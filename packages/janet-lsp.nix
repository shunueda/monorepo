{
  lib,
  stdenv,
  fetchFromGitHub,
  janet,
  jpm,
  makeWrapper,
  versionCheckHook,
}:

let
  # Dependencies pinned in upstream's lockfile.jdn
  spork = fetchFromGitHub {
    owner = "janet-lang";
    repo = "spork";
    rev = "dbfc90d4c86fa54a74c56d406517605e49569a8b";
    hash = "sha256-NbQ7Ghu1VINlkMAzQfVUQRtLQ3sUOYjMnrfFV2H1ZNo=";
  };
  cmd = fetchFromGitHub {
    owner = "CFiggers";
    repo = "cmd";
    rev = "b0a34d6e854578bd672d43303e80b9777af08b42";
    hash = "sha256-Kkwde3hHgbi8aj9ud6rOh13KWVxdNCNY4zXnDVj7uzA=";
  };
  judge = fetchFromGitHub {
    owner = "CFiggers";
    repo = "judge";
    rev = "1d329cb3a7384c3ff0f6232e60d81aa9db3a5440";
    hash = "sha256-iR7bCEVvJK3lF9m4hXJhQ4JRnhvcGjgBrWuWIiYT7dg=";
  };
in
stdenv.mkDerivation (finalAttrs: {
  pname = "janet-lsp";
  version = "0.0.13";

  src = fetchFromGitHub {
    owner = "CFiggers";
    repo = "janet-lsp";
    tag = "v${finalAttrs.version}";
    hash = "sha256-lJzTQmjQyyWq+HYEInJuPdcxUwz+KybI5jl0pj9jtIs=";
  };

  # Upstream shells out to git at build time to get the commit hash for
  # `--version`; hardcode the tag's short commit hash instead. `(comment` swallows
  # the original git-calling form.
  postPatch = ''
    substituteInPlace src/main.janet \
      --replace-fail '(def commit' '(def commit "c3ec07d") (comment'
  '';

  nativeBuildInputs = [
    janet
    jpm
    makeWrapper
  ];

  buildPhase = ''
    runHook preBuild

    export JANET_TREE=$TMPDIR/janet-tree
    mkdir -p $JANET_TREE

    for dep in ${spork} ${cmd} ${judge}; do
      cp -r --no-preserve=mode $dep $TMPDIR/dep
      (cd $TMPDIR/dep && jpm --tree=$JANET_TREE install)
      rm -rf $TMPDIR/dep
    done

    jpm --tree=$JANET_TREE build

    runHook postBuild
  '';

  installPhase = ''
    runHook preInstall

    install -Dm644 build/janet-lsp.jimage $out/share/janet-lsp/janet-lsp.jimage
    makeWrapper ${lib.getExe janet} $out/bin/janet-lsp \
      --add-flags "-i $out/share/janet-lsp/janet-lsp.jimage"

    runHook postInstall
  '';

  nativeInstallCheckInputs = [ versionCheckHook ];
  doInstallCheck = true;

  meta = {
    description = "Language Server Protocol implementation for the Janet programming language";
    homepage = "https://github.com/CFiggers/janet-lsp";
    changelog = "https://github.com/CFiggers/janet-lsp/blob/v${finalAttrs.version}/CHANGELOG.md";
    license = lib.licenses.mit;
    maintainers = [ ];
    mainProgram = "janet-lsp";
    inherit (janet.meta) platforms;
  };
})
