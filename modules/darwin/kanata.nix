{
  config,
  lib,
  pkgs,
  ...
}:
let
  cfg = config.services.kanata;
  driver = cfg.package.passthru.darwinDriver;
  driverDir = "/Applications/.Nix-Karabiner";
in
{
  options.services.kanata = {
    enable = lib.mkEnableOption "kanata";
    package = lib.mkPackageOption pkgs "kanata" { };
    config = lib.mkOption {
      type = lib.types.lines;
      description = "kanata configuration (.kbd).";
    };
  };

  config = lib.mkIf cfg.enable {
    launchd.daemons = {
      karabiner-vhid-activate = {
        script = ''
          if [[ $(cat ${driverDir}/.source 2>/dev/null) != ${driver} ]]; then
            rm -rf ${driverDir}
            mkdir -p ${driverDir}
            cp -R ${driver}/Applications/.Karabiner-VirtualHIDDevice-Manager.app ${driverDir}
            echo ${driver} > ${driverDir}/.source
          fi
          exec ${driverDir}/.Karabiner-VirtualHIDDevice-Manager.app/Contents/MacOS/Karabiner-VirtualHIDDevice-Manager activate
        '';
        serviceConfig.RunAtLoad = true;
      };
      # `command` (unlike raw ProgramArguments) is wrapped in `wait4path /nix/store`,
      # so these don't fail with "missing executable" at boot before /nix is mounted.
      karabiner-vhid-daemon.command = lib.escapeShellArg "${driver}/Library/Application Support/org.pqrs/Karabiner-DriverKit-VirtualHIDDevice/Applications/Karabiner-VirtualHIDDevice-Daemon.app/Contents/MacOS/Karabiner-VirtualHIDDevice-Daemon";
      karabiner-vhid-daemon.serviceConfig = {
        RunAtLoad = true;
        KeepAlive = true;
        ProcessType = "Interactive";
      };
      kanata.command = lib.escapeShellArgs [
        (lib.getExe cfg.package)
        "--cfg"
        "${pkgs.writeText "kanata.kbd" cfg.config}"
      ];
      kanata.serviceConfig = {
        RunAtLoad = true;
        KeepAlive = true;
        ProcessType = "Interactive";
        StandardOutPath = "/var/log/kanata.log";
        StandardErrorPath = "/var/log/kanata.log";
      };
    };
  };
}
