{
  writableTmpDirAsHomeHook,
  nodejs,
  terraform,
  stdenv,
  writeTextFile,
  lib,
  uedaTerraformProviders,
  package-lock2nix,
  node-gyp,
  nodejs_22,
  python3,
  linkFarm,
}:

let
  inherit (stdenv.hostPlatform) system;
  final = package-lock2nix.mkNpmModule {
    src = ./.;
    passthru = { inherit gen; };
    npmOverrides = final: prev: {
      # node-pty-prebuilt-multiarch ships no prebuilt binary for aarch64-linux,
      # so build it from source there.
      "node_modules/@cdktf/node-pty-prebuilt-multiarch" =
        prev."node_modules/@cdktf/node-pty-prebuilt-multiarch".overrideAttrs
          (
            self:
            lib.optionalAttrs (system == "aarch64-linux") {
              nativeBuildInputs = self.nativeBuildInputs ++ [
                (node-gyp.override { nodejs = nodejs_22; })
                python3
              ];
              NODE_PATH = linkFarm "node-pty-node-path" { nan = final."node_modules/nan"; };
              dontBuild = false;
              buildPhase = ''
                runHook preBuild
                node-gyp rebuild
                runHook postBuild
              '';
            }
          );
    };
  };
  # Minimal cdktf.json used for geneting the bindings.
  cdktfJson = writeTextFile {
    name = "cdktf.json";
    text = builtins.toJSON {
      app = "unused";
      language = "typescript";
      terraformProviders = map (
        provider:
        # Assuming registry.terraform.io because nixpkgs-terraform-providers-bin has
        # an everlasting TODO: https://github.com/nix-community/nixpkgs-terraform-providers-bin/blob/4f8dfea41cd94403a6c768923b3ddcb15fd4c611/default.nix#L26
        lib.replaceString "registry.terraform.io/" "" provider.provider-source-address
      ) uedaTerraformProviders;
    };
  };
  gen = stdenv.mkDerivation {
    name = "cdktf-providers";

    nativeBuildInputs = [
      final
      nodejs
      terraform
      # cdktf wants to write in homedir for cache
      writableTmpDirAsHomeHook
    ];

    dontUnpack = true;

    # Disable telemetry, requires internet access.
    CHECKPOINT_DISABLE = 1;

    buildPhase = ''
      cp ${cdktfJson} cdktf.json

      cdktf get
    '';

    installPhase = ''
      mkdir -p $out

      cp -r .gen/* $out/
    '';
  };
in
final
