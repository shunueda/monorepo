{ inputs, config, ... }:
let
  inherit (config) constants;
in
{
  flake.homeModules.common =
    {
      pkgs,
      config,
      lib,
      ...
    }:
    let
      inherit (pkgs.stdenv.hostPlatform) system isDarwin isLinux;
      availableOnSystem = p: lib.meta.availableOn { inherit system; } p && !(p.meta.broken or false);

      inherit (inputs.nur.legacyPackages.${system}.repos.rycee) firefox-addons;
    in
    {
      imports = [
        inputs.nocommit.homeModules.default
        ./ghq.nix
        ./tridactyl.nix
      ];
      xdg = {
        enable = true;
        configFile = {
          emacs = {
            source = ../../emacs;
            recursive = true;
          };
        };
      };
      gtk = {
        enable = isLinux;
        gtk3.extraConfig.gtk-key-theme-name = "Emacs";
      };
      programs = {
        # keep-sorted start block=yes
        alacritty = {
          enable = true;
          theme = "alabaster";
          settings = {
            window = {
              option_as_alt = "Both";
              padding = {
                x = 10;
                y = 10;
              };
            };
            keyboard = {
              bindings =
                lib.mapAttrsToList
                  (key: action: {
                    inherit key action;
                    mods = "Control";
                    mode = "Vi";
                  })
                  {
                    # keep-sorted start
                    A = "First";
                    B = "Left";
                    E = "Last";
                    F = "Right";
                    N = "Down";
                    P = "Up";
                    S = "SearchForward";
                    Space = "ToggleNormalSelection";
                    W = "Copy";
                    Y = "Paste";
                    # keep-sorted end
                  }
                ++ (lib.mapAttrsToList
                  (key: action: {
                    inherit key action;
                    mods = "Control";
                  })
                  {
                    # keep-sorted start
                    S = "SearchForward";
                    Y = "Paste";
                    # keep-sorted end
                  }
                );
            };
          };
        };
        bash = {
          enable = true;
          shellOptions = [
            "globstar"
            "histreedit"
            "extglob"
          ];
          historyControl = [
            "ignorespace"
            "ignoredups"
          ];
          historySize = 1000000;
          historyFileSize = 1000000;
          historyFile = "${config.xdg.stateHome}/bash/history";
          initExtra = ''
            export PS1="\[\033[1;32m\]\u@\h\[\033[0m\]:\[\033[1;34m\]\w\[\033[0m\]\$ "

            z() {
              local repo="$(ghq list | fzf)"
              if [[ -n "$repo" ]]; then
                cd "$(ghq root)/$repo"
              fi
            }

            zi() {
              local root="$(git rev-parse --show-toplevel)"
              local dir="$(cd "$root" && fd --type d . | fzf)"
              if [[ -n "$dir" ]]; then
                cd "$root/$dir"
              fi
            }

            histsync() {
              history -a

              local passentry="ShellHistories/$HOSTNAME"

              (cat "$HISTFILE" 2>/dev/null; pass show "$passentry" 2>/dev/null) |
                awk '!a[$0]++' |
                ${pkgs.moreutils}/bin/sponge "$HISTFILE"

              <"$HISTFILE" pass insert -mf "$passentry"

              history -c
              history -r
            }

            alias ns="nix-search-tv print | fzf --preview 'nix-search-tv preview {}' --scheme history"

            . "${pkgs.passExtensions.pass-otp}/share/bash-completion/completions/pass-otp"
          '';
        };
        cargo = {
          enable = true;
          package = null;
          cargoHome = "${config.xdg.dataHome}/cargo";
        };
        direnv = {
          enable = true;
          nix-direnv.enable = true;
        };
        emacs = {
          enable = true;
          extraPackages =
            epkgs: with epkgs; [
              # keep-sorted start
              avy
              browse-at-remote
              consult
              corfu
              diff-hl
              dimmer
              elfeed
              embark
              embark-consult
              envrc
              exec-path-from-shell
              ghq
              gptel
              hl-todo
              jinx
              kkp
              kotlin-ts-mode
              magit
              markdown-mode
              mistty
              multiple-cursors
              neocaml
              nix-ts-mode
              no-littering
              ocaml-eglot
              orderless
              org-modern
              paredit
              password-store
              remoto
              super-save
              treesit-auto
              treesit-grammars.with-all-grammars
              trust-manager
              undo-tree
              vertico
              wgrep
              xclip
              # keep-sorted end
            ];
        };
        fd.enable = true;
        fzf.enable = true;
        ghq = {
          enable = true;
          settings = {
            root = "${config.home.homeDirectory}/code";
          };
        };
        git = {
          enable = true;
          signing = {
            key = constants.ueda.keys.fingerprint;
            format = "openpgp";
          };
          settings = {
            init = {
              defaultBranch = "master";
            };
            user = {
              name = "Shun Ueda";
              email = "git@shunueda.org";
            };
            diff.algorithm = "histogram";
            rebase = {
              autosquash = true;
              autostash = true;
              stat = true;
            };
            merge.directoryRenames = true;
            rerere = {
              autoupdate = true;
              enabled = true;
            };
            pull.rebase = true;
            push.autoSetupRemote = true;
            github.user = "shunueda";
          };
        };
        go = {
          enable = true;
          package = null;
          env = {
            GOPATH = "${config.xdg.dataHome}/go";
          };
        };
        gpg = {
          enable = true;
          publicKeys = [
            {
              source = constants.ueda.keys.gpg;
              trust = "ultimate";
            }
          ];
          homedir = "${config.xdg.dataHome}/gnupg";
          scdaemonSettings = {
            disable-ccid = true;
          };
          settings = {
            keyid-format = "0xlong";
            with-fingerprint = true;
            list-options = "show-uid-validity";
            verify-options = "show-uid-validity";
            no-comments = true;
            no-emit-version = true;
            no-greeting = true;
          };
        };
        gradle = {
          enable = true;
          package = null;
          # https://github.com/nix-community/home-manager/pull/10092
          home = "${config.xdg.dataHome}/gradle";
        };
        home-manager.enable = true;
        librewolf = {
          enable = true;
          configPath = "${config.xdg.configHome}/librewolf";
          policies = {
            GenerativeAI.Enabled = false;
          };
          nativeMessagingHosts = with pkgs; [
            passff-host
            tridactyl-native
          ];
          profiles.default = {
            search = {
              force = true;
              default = "ddg-noai";
              engines = {
                "ddg-noai" = {
                  urls = [
                    {
                      template = "https://noai.duckduckgo.com/";
                      params = [ (lib.nameValuePair "q" "{searchTerms}") ];
                    }
                  ];
                  definedAliases = [ "@noai" ];
                };
              };
            };
            extensions = {
              force = true;
              packages = with firefox-addons; [
                passff
                tridactyl
              ];
            };
            settings = {
              "extensions.autoDisableScopes" = 0; # Enable extensions automatically
              "browser.startup.homepage" = "about:blank";
              "browser.startup.page" = 1; # homepage
              "browser.cache.disk.parent_directory" = "${config.xdg.cacheHome}/librewolf";
              "browser.uidensity" = 1; # compact
              "browser.nova.enabled" = false;
              "signon.rememberSignons" = false;
              "browser.toolbars.bookmarks.visibility" = "never";
              "privacy.resistFingerprinting" = false; # Make rendering smoother
              "layers.acceleration.force-enabled" = true;
              "gfx.webrender.all" = true;
            };
          };
        };
        mergiraf = {
          enable = true;
          enableGitIntegration = true;
        };
        nix-search-tv = {
          enable = true;
          settings = {
            update_interval = "24h";
            indexes = [
              "nixpkgs"
              "home-manager"
              "darwin"
              "noogle"
            ];
          };
        };
        nocommit = {
          enable = true;
          enableGitIntegration = true;
          useConfigBasedHook = true;
        };
        npm = {
          enable = true;
          package = null; # I just want the xdg configs
        };
        password-store = {
          enable = true;
          package = pkgs.pass.withExtensions (
            exts: with exts; [
              pass-file
              pass-otp
            ]
          );
          settings = {
            PASSWORD_STORE_DIR = "${config.xdg.dataHome}/password-store";
          };
        };
        ripgrep.enable = true;
        ssh = {
          enable = true;
          enableDefaultConfig = false;
          settings = {
            "*" = {
              # Dangerous! Explicitly turn off for all hosts.
              ForwardAgent = false;
            };
            "*.local" = {
              ForwardAgent = true;
            };
          };
        };
        # keep-sorted end
      };
      services = {
        gpg-agent = {
          enable = true;
          enableSshSupport = true;
          pinentry = {
            package = if isDarwin then pkgs.pinentry_mac else pkgs.pinentry-gnome3;
          };
          defaultCacheTtl = 600;
          maxCacheTtl = 7200;
        };
      };
      fonts.fontconfig.enable = true;
      home = {
        packages = lib.filter availableOnSystem (
          with pkgs;
          [
            # keep-sorted start
            brightnessctl
            coreutils
            findutils
            git-absorb
            janet-lsp
            moreutils
            playerctl
            pngpaste
            qrcode
            trash-cli
            tree
            wireplumber
            wlr-randr
            yubikey-manager
            zbar
            # keep-sorted end
          ]
        );
        preferXdgDirectories = true;
        sessionVariables = {
          NODE_REPL_HISTORY = "${config.xdg.dataHome}/node_repl_history";
          PYTHON_HISTORY = "${config.xdg.stateHome}/python_history";
        };
        file = {
          # Hack to manage LibreWolf extension configs
          "${config.programs.librewolf.configPath}/Profiles/default/extension-settings.json" =
            lib.mkIf config.programs.librewolf.enable
              {
                text = lib.toJSON {
                  version = 3;
                  commands = {
                    _execute_browser_action = {
                      precedenceList = [
                        {
                          id = firefox-addons.passff.addonId;
                          enabled = true;
                          installDate = 1000;
                          value = {
                            shortcut = if isDarwin then "MacCtrl+J" else "Ctrl+J";
                          };
                        }
                      ];
                    };
                  };
                };
              };
        };
        activation = {
          # Darwin-specific activation script
          darwin = lib.mkIf isDarwin (
            lib.hm.dag.entryAfter [ "writeBoundary" ] (
              let
                activation = pkgs.writeShellApplication {
                  name = "ueda-darwin-activation";
                  runtimeInputs = with pkgs; [
                    defaultbrowser
                    displaymode
                    gawk
                  ];
                  text = ''
                    # No way?
                    export PATH="$PATH:/usr/bin:/usr/sbin"

                    # Set the default browser
                    defaultbrowser ${pkgs.librewolf.pname}

                    # Residue from setup
                    rm -f ~/.zsh_history ~/.zsh_sessions

                    # Get the display size
                    width=$(system_profiler SPDisplaysDataType | awk '/Resolution/ {print $2; exit}')
                    if [[ "$width" = 3456 ]]; then # 16-inch
                      displaymode t 2056 1329 || true
                    else # 14-inch
                      displaymode t 1800 1169 || true
                    fi

                    paired=$(sc_auth list | awk '/Hash:/ {print $2}')
                    if [[ "$paired" != *"${constants.ueda.keys.piv.hash}"* ]]; then
                      sudo sc_auth pair -h ${constants.ueda.keys.piv.hash}
                    fi

                    # TODO: Cleanup homedir
                    # killall Finder
                    # osascript -e 'tell application "Finder" to quit'
                    # rm -rf ~/Downloads ~/Desktop ~/Documents ~/Movies ~/Music ~/Pictures

                    # Flush macOS preference caches
                    /System/Library/PrivateFrameworks/SystemAdministration.framework/Resources/activateSettings -u
                  '';
                };
              in
              lib.getExe activation
            )
          );
        };
      };
    };
}
