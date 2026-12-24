;; -*- lexical-binding: t; -*-

(require 'xdg)

(add-to-list 'package-archives '("melpa" . "https://melpa.org/packages/") t)

(use-package
  no-littering
  :init (setq no-littering-var-directory (expand-file-name "emacs/" (xdg-state-home)))
  :config (setq custom-file (no-littering-expand-etc-file-name "custom.el")))

(use-package
  exec-path-from-shell
  :when (memq window-system '(mac ns x))
  :config
  ;; https://github.com/purcell/exec-path-from-shell/blob/6146fdc16e9882df270be7e58ae8d628032d6bc4/README.md#usage
  (dolist
    (var
      '
      ("SSH_AUTH_SOCK"
        "SSH_AGENT_PID"
        "GPG_AGENT_INFO"
        "GNUPGHOME"
        "LANG"
        "LC_CTYPE"
        "NIX_SSL_CERT_FILE"
        "NIX_PATH"
        "PASSWORD_STORE_DIR"))
    (add-to-list 'exec-path-from-shell-variables var))
  (exec-path-from-shell-initialize))

(setq
  ;; keep-sorted start
  ;; Don't warn on advice
  ad-redefinition-action 'accept
  ;; Don't show the startup message
  auto-save-default nil
  completion-cycle-threshold t
  confirm-kill-emacs 'yes-or-no-p
  delete-by-moving-to-trash t
  eglot-code-action-indications nil
  eglot-documentation-renderer 'markdown-ts-view-mode
  eldoc-help-at-pt t
  frame-resize-pixelwise t
  ;; Revert Dired and other buffers
  global-auto-revert-non-file-buffers t
  indent-tabs-mode nil
  ;; Don't show the startup message
  inhibit-startup-message t
  kill-region-dwim 'emacs-word
  ;; Don't warn on large files
  large-file-warning-threshold nil
  ;; Make super-save work nicely with Magit
  ;; https://github.com/bbatsov/super-save/issues/7#issuecomment-872380612
  magit-save-repository-buffers 'dontask
  ;; No backup files
  make-backup-files nil
  markdown-display-remote-images t
  markdown-enable-math t
  mode-line-collapse-minor-modes '(flymake-mode undo-tree-mode super-save-mode eldoc-mode visual-line-mode jinx-mode)
  ;; Silence compiler warnings as they can be pretty disruptive
  native-comp-async-report-warnings-errors nil
  org-startup-with-inline-images t
  read-buffer-completion-ignore-case t
  read-file-name-completion-ignore-case t
  ;; Make it easy to cycle through previous items in the mark ring
  set-mark-command-repeat-pop t
  tab-always-indent 'complete
  tab-width 2
  treesit-font-lock-level 4
  use-dialog-box nil
  use-package-always-ensure nil
  ;; yes/no to y/n
  use-short-answers t
  vc-allow-rewriting-published-history t
  vc-auto-revert-mode t
  vc-dir-auto-hide-up-to-date 'revert
  ;; Follow symlinks to VC-controlled files without warning
  vc-follow-symlinks t
  visible-bell t
  window-resize-pixelwise t
  ;; keep-sorted end
  )

;; On macOS disable the native trash
(when (and (eq system-type 'darwin)) (fmakunbound 'system-move-file-to-trash))

;; Local custom file if possible
(when (file-exists-p custom-file) (load custom-file))

;; Enable pass for auth-source
(use-package auth-source-pass :config (auth-source-pass-enable))

;; Causes Emacs to freeze
(global-unset-key [C-wheel-up])
(global-unset-key [C-wheel-down])

;; Disable minimizing the window
(global-unset-key (kbd "C-z"))
(global-unset-key (kbd "C-x C-z"))
(global-unset-key (kbd "s-m"))

;; Don't go all the way to the front of line
(keymap-global-set "C-a" #'back-to-indentation)

;; Swap the Backspace and DEL
(define-key key-translation-map (kbd "C-h") (kbd "DEL"))

;; Core modes keep-sorted start
;; Show column number on mode line
(column-number-mode 1)
;; Display time in mode line / tab bar
(display-time-mode 1)
;; Auto-close parens
(electric-pair-mode 1)
;; Refresh buffers with changed local files
(global-auto-revert-mode 1)
;; Display line numbers
(global-display-line-numbers-mode t)
;; Visually wrap long lines in all buffers
(global-visual-line-mode 1)
;; Hide the menu bar
(menu-bar-mode 0)
;; Enable repeating key maps
(repeat-mode 1)
;; Save minibuffer history
(savehist-mode 1)
;; Hide the scroll bar
(scroll-bar-mode 0)
;; Remember previous tab window configurations
(tab-bar-history-mode 1)
;; Hide the tool bar
(tool-bar-mode 0)
;; keep-sorted end

;; Terminal only
(unless (display-graphic-p) (xterm-mouse-mode 1))

(use-package
  erc
  :defer t
  :init
  (defun ueda/irc-connect ()
    (interactive)
    (erc-tls
      :server "chat.sr.ht"
      :port 6697
      :nick "ueda"
      :user "ueda/irc.libera.chat"
      :id 'Libera.Chat
      :password (auth-source-pass-get 'secret "ApiKeys/SRHT_TOKEN")))
  :custom (erc-track-position-in-mode-line nil)
  :config
  (add-to-list 'erc-modules 'sasl)
  (remove-hook 'erc-kill-channel-hook #'erc-part-channel-on-kill))

(use-package avy :config (global-set-key (kbd "C-'") 'avy-goto-char-2))

(use-package
  markdown-mode
  :mode ("README\\.md\\'" . gfm-mode)
  :init (setq markdown-command "multimarkdown")
  :bind (:map markdown-mode-map ("C-c C-e" . markdown-do)))

;; TODO: not in nixpkgs yet
(use-package
  janet-ts-mode
  :vc (:url "https://github.com/sogaiu/janet-ts-mode" :rev "d08adfb4ed901e00f31ccce89a855b7459cbf173"))

(use-package
  multiple-cursors
  :bind (("C->" . mc/mark-next-like-this) ("C-<" . mc/mark-previous-like-this)))

(use-package
  orderless
  :custom
  (completion-styles '(orderless basic))
  (completion-category-overrides '((file (styles basic partial-completion)))))

(use-package super-save :config (super-save-mode t))

(use-package trust-manager :config (trust-manager-mode t))

(use-package undo-tree :config (setq undo-tree-auto-save-history nil) (global-undo-tree-mode))

(use-package vertico :init (vertico-mode 1))

(use-package
  vertico-directory
  :after vertico
  :bind (:map vertico-map ("RET" . vertico-directory-enter) ("DEL" . vertico-directory-delete-char)))

(use-package
  diff-hl
  :init
  (add-hook 'prog-mode-hook 'turn-on-diff-hl-mode)
  (add-hook 'vc-dir-mode-hook 'turn-on-diff-hl-mode)
  (add-hook 'magit-post-refresh-hook 'diff-hl-magit-post-refresh)
  :config (diff-hl-flydiff-mode 1))

(use-package embark :bind ("C-." . embark-act) ("C-;" . embark-dwim))

(use-package
  treesit-auto
  :config
  (treesit-auto-add-to-auto-mode-alist 'all)
  (global-treesit-auto-mode))
(use-package
  consult
  :custom
  ;; Immediately show results
  (consult-async-min-input 1) (consult-async-input-debounce 0) (consult-async-input-throttle 0)
  ;; Overlay default key-binds
  :bind
  (("C-s" . consult-line)
    ("C-x b" . consult-buffer)
    ("M-g g" . consult-goto-line)
    ("M-g o" . consult-outline)))
(use-package
  corfu
  :custom
  (corfu-auto t)
  (corfu-auto-prefix 1)
  (corfu-cycle t)
  (corfu-popupinfo-delay '(0.1 . 0.05))
  (corfu-popupinfo-max-height 20)
  (corfu-popupinfo-max-width 80)
  :init
  (global-corfu-mode)
  (corfu-popupinfo-mode 1))
(use-package
  kkp
  :unless (display-graphic-p)
  :custom (kkp-active-enhancements '(disambiguate-escape-codes report-alternate-keys))
  :hook (tty-setup . global-kkp-mode))
(use-package xclip :unless (display-graphic-p) :config (xclip-mode 1))
(use-package
  jinx
  :hook (emacs-startup . global-jinx-mode)
  :bind (("M-$" . jinx-correct) ("C-M-$" . jinx-languages))
  :config (setf (alist-get 'prog-mode jinx-include-faces) '(font-lock-comment-face font-lock-doc-face)))
(use-package
  dimmer
  :custom
  (dimmer-fraction 0.75)
  (dimmer-adjustment-mode :foreground)
  :config
  (dimmer-configure-magit)
  (dimmer-configure-org)
  (dimmer-mode t))
(use-package embark-consult :hook (embark-collect-mode . consult-preview-at-point-mode))

(use-package
  ocaml-eglot
  :hook
  (neocaml-base-mode . ocaml-eglot-mode)
  (ocaml-eglot-mode . eglot-ensure))

(use-package
  org
  :config
  ;; OCaml uses Tuareg by default, but I use neocaml.
  (add-to-list 'org-src-lang-modes (cons "ocaml" 'neocaml)))

(use-package
  project
  :config
  (require 'keymap)
  (require 'cl-seq)

  (defun ueda/project-remember-ghq-dirs (&rest _)
    "Populate the project switcher list from `ghq`"
    (dolist
      (project (split-string (shell-command-to-string "ghq list --full-path") "\n" t))
      (project--remember-dir (file-name-as-directory project))))

  (advice-add 'project-prompt-project-dir :before #'ueda/project-remember-ghq-dirs)

  (ueda/project-remember-ghq-dirs)

  ;; https://github.com/minad/consult/wiki#use-consult-ripgrep-instead-of-project-find-regexp-in-projectel
  (keymap-substitute project-prefix-map #'project-find-regexp #'consult-ripgrep)
  (cl-nsubstitute-if
    '(consult-ripgrep "Find regexp")
    (pcase-lambda (`(,cmd _)) (eq cmd #'project-find-regexp))
    project-switch-commands)

  ;; consult-fd version of above
  (keymap-substitute project-prefix-map #'project-find-file #'consult-fd)
  (cl-nsubstitute-if
    '(consult-fd "Find file")
    (pcase-lambda (`(,cmd _)) (eq cmd #'project-find-file))
    project-switch-commands))

(use-package envrc :hook (after-init . envrc-global-mode) :custom (envrc-async t))

(use-package editorconfig :config (editorconfig-mode 1))

(use-package
  elfeed
  :ensure t
  :bind ("C-x w" . elfeed)
  :config (setq elfeed-feeds '("https://www.takeokunn.org/index.xml")))

(use-package
  eglot
  :custom (eglot-extend-to-xref t)
  :hook
  (rust-ts-mode . eglot-ensure)
  (typescript-ts-mode . eglot-ensure)
  (tsx-ts-mode . eglot-ensure)
  (nix-ts-mode . eglot-ensure)
  (python-ts-mode . eglot-ensure)
  (go-ts-mode . eglot-ensure)
  (terraform-mode . eglot-ensure)
  (janet-ts-mode . eglot-ensure)
  (c-ts-mode . eglot-ensure)
  :config
  (add-to-list 'eglot-server-programs '(nix-ts-mode . ("nixd")))
  (add-to-list 'eglot-server-programs '(python-ts-mode . ("pylsp")))
  (add-to-list 'eglot-server-programs '(go-ts-mode . ("gopls")))
  (add-to-list 'eglot-server-programs '(kotlin-ts-mode . ("kotlin-language-server")))
  (add-to-list 'eglot-server-programs '(terraform-mode . ("tofu-ls" "serve")))
  (add-to-list 'eglot-server-programs '(janet-ts-mode . ("janet-lsp")))
  (add-to-list 'eglot-server-programs '(c-ts-mode . ("clangd")))

  (defun ueda/rust-analyzer-contact (_interactive)
    (let*
      (
        (root (project-root (project-current t)))
        (default-directory root)
        (manifests
          (split-string
            (shell-command-to-string
              "git ls-files --cached --others --exclude-standard -- '*Cargo.toml'")
            "\n" t)))
      (list
        "rust-analyzer"
        :initializationOptions
        (list
          :linkedProjects (vconcat manifests)
          :cargo '(:allFeatures t)
          :check '(:command "clippy")))))

  (add-to-list 'eglot-server-programs '(rust-ts-mode . ueda/rust-analyzer-contact))
  (add-to-list 'completion-category-overrides '(eglot (styles orderless))))

(use-package
  hl-todo
  :custom
  (hl-todo-keyword-faces
    `
    (("TODO" . (:background "#B8860B" :foreground "white" :weight bold))
      ("FIXME" . (:background "#D32F2F" :foreground "white" :weight bold))
      (,(concat "NO" "COMMIT") . (:background "#9C27B0" :foreground "white" :weight bold))
      (,(concat "NO" "MERGE") . (:background "#C2185B" :foreground "white" :weight bold))))
  :config (global-hl-todo-mode))

(use-package
  org-modern
  :config (global-org-modern-mode)
  :custom
  ;; https://github.com/minad/org-modern/issues/272
  (org-modern-fold-stars '(("▶" . "▼") ("▷" . "▽") ("⏵" . "⏷") ("▹" . "▿") ("▸" . "▾"))))
(use-package browse-at-remote :custom (browse-at-remote-prefer-symbolic nil))
(use-package
  magit
  :config
  ;; https://github.com/magit/magit/issues/3723#issuecomment-634967479
  (setq magit-diff-refine-hunk t)
  (transient-replace-suffix
    'magit-commit
    'magit-commit-autofixup
    '("x" "Absorb changes" magit-commit-absorb)))

(use-package
  gptel
  :bind
  (("C-c g c" . ueda/consult-chat)
    ("C-c g g" . ueda/consult-gptel)
    ("C-c g m" . gptel-menu)
    ("C-c g r" . gptel-rewrite))
  :config
  (setq
    gptel-include-reasoning nil
    gptel-model 'deepseek/deepseek-v4-flash
    gptel-default-mode 'org-mode
    gptel-system-prompt (lambda () (auth-source-pass-get 'secret "Misc/system-prompt"))
    gptel-backend
    (gptel-make-openai
      "OpenRouter"
      :host "openrouter.ai"
      :endpoint "/api/v1/chat/completions"
      :stream t
      :key (lambda () (auth-source-pass-get 'secret "ApiKeys/OPENROUTER_API_KEY"))
      :request-params
      '
      (:tools
        [(:type "openrouter:web_search" :parameters (:max_results 5))
          (:type "openrouter:web_fetch" :parameters (:max_content_tokens 20000))])
      :models '(deepseek/deepseek-v4-flash moonshotai/kimi-k2.5)))

  ;; https://gptel.org/manual.html#org8e1735f
  (defvar gptel-mode-chat-directory (file-name-concat (xdg-data-home) "gptel-chat")
    "Directory in which to store gptel chats.")

  (defun gptel-mode-assign-filename ()
    "If this is a dissociated chat buffer, save it to a predetermined location.

Intended to be added to `before-save-hook' in gptel chat buffers.  Use a
prefix-arg to save manually."
    (unless
      (or (buffer-file-name) current-prefix-arg) (make-directory gptel-mode-chat-directory t)
      (setq buffer-file-name
        (file-name-concat
          gptel-mode-chat-directory
          (concat
            (format-time-string "%Y%m%d%H%M%S-")
            (file-name-sans-extension (replace-regexp-in-string " " "-" (buffer-name)))
            (pcase major-mode
              ('org-mode ".org")
              ('markdown-mode ".md")
              (_ ".txt")))))
      (rename-buffer (file-name-nondirectory buffer-file-name) t)))

  (defun gptel-mode-auto-save-chat ()
    "Enable saving chat buffers to predetermined location."
    (add-hook 'before-save-hook #'gptel-mode-assign-filename nil 'local))
  (add-hook 'gptel-mode-hook #'gptel-mode-auto-save-chat)

  ;; https://gptel.org/manual.html#org95179ad
  (defun my/gptel-mode-auto ()
    "Ensure that this file opens with `gptel-mode' enabled."
    (save-excursion
      (let ((enable-local-variables t))
        ; Ensure we can modify local variables
        (if
          (and
            (save-excursion
              (goto-char (point-min))
              (looking-at ".*-\\*-")))
          ; If there's a -*- line
          ;; First remove any existing eval, then add the new one
          (modify-file-local-variable-prop-line 'eval nil 'delete))
        ;; Always add our eval
        (add-file-local-variable-prop-line 'eval '(and (fboundp 'gptel-mode) (gptel-mode 1))))))

  (add-hook 'gptel-save-state-hook #'my/gptel-mode-auto)

  (require 'consult)

  (defun ueda/consult-chat ()
    "Pick a saved gptel chat, `consult-theme'-style."
    (interactive)
    (let
      (
        (default-directory (file-name-as-directory gptel-mode-chat-directory))
        (new "+ New chat"))
      (let
        (
          (sel
            (consult--read
              (cons new (nreverse (directory-files default-directory nil "\\.org\\'")))
              :prompt "Chat: "
              :category 'file
              :require-match t
              :sort nil
              :group
              (lambda (cand transform)
                (if transform
                  cand
                  (and (not (string= cand new)) "Chats")))
              :lookup
              (lambda (selected &rest _)
                (and selected
                  (if (string= selected new)
                    :new selected)))
              :state
              (let ((preview (consult--file-preview)))
                (lambda (action cand)
                  (when (and cand (not (eq cand :new))) (funcall preview action cand)))))))
        (cond
          ((eq sel :new)
            (call-interactively #'gptel))
          (sel
            (find-file sel))))))

  (defun ueda/consult-gptel ()
    (interactive)
    (consult-ripgrep gptel-mode-chat-directory))

  ;; https://gist.github.com/alexispurslane/ec563d79c08c4f49c840ee82be495beb
  (add-hook
    'gptel-post-response-functions
    (lambda (beg end)
      (when
        (derived-mode-p 'org-mode)
        (save-restriction
          (narrow-to-region beg end)
          (org-table-map-tables #'org-table-align))))))
