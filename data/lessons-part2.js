window.ACADEMY_LESSONS_PART2 = [
  {
    "id": "structured-logs",
    "num": 28,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Strukturált JSONL naplózás",
      "en": "Structured JSONL Logging",
      "zh": "结构化 JSONL 日志"
    },
    "summary": {
      "hu": "Bocsáss ki géppel elemezhető JSONL logokat időbélyeggel és korrelációs azonosítóval.",
      "en": "Emit machine-parseable JSONL logs with UTC timestamps and correlation IDs.",
      "zh": "输出带 UTC 时间戳与关联 ID 的机器可读 JSONL 日志。"
    },
    "agenticNote": {
      "hu": "A JSONL naplókat mind a Datadog/Loki, mind a hibakereső AI ágens azonnal tudja szűrni.",
      "en": "JSONL logs feed directly into Loki/Datadog and incident-triage AI agents.",
      "zh": "JSONL 日志可直接接入 Loki/Datadog 以及故障排查 AI 智能体。"
    },
    "code": "log_json() {\n  jq -cn --arg ts \"$(date -u +%FT%TZ)\" --arg lvl \"$1\" --arg msg \"$2\" \\\n    '{ts:$ts, level:$lvl, msg:$msg}' >&2\n}\nlog_json \"info\" \"deploy gate passed\"",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "jq -cn",
            "v": "compact JSON"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`-c` egyetlen sorba tömöríti a JSON-t (JSONL formátum).",
          "en": "`-c` emits compact single-line JSON (JSONL).",
          "zh": "`-c` 输出紧凑单行 JSON（JSONL 格式）。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "stderr",
            "v": "JSONL"
          }
        ],
        "out": [
          "{\"ts\":\"2026-12-19T17:40:00Z\",\"level\":\"info\",\"msg\":\"deploy gate passed\"}"
        ],
        "explain": {
          "hu": "A `>&2` megőrzi a stdout-ot a valódi adatoknak.",
          "en": "`>&2` keeps stdout clean for program output.",
          "zh": "`>&2` 保持 stdout 专用于业务数据输出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `-c` kapcsoló a `jq -cn` parancsban?",
        "en": "What does `-c` do in `jq -cn`?",
        "zh": "`jq -cn` 中的 `-c` 有何作用？"
      },
      "opts": [
        {
          "hu": "Kompakt, egysoros JSON kimenetet ír (JSONL-hez ideális)",
          "en": "Outputs compact single-line JSON ideal for JSONL streams",
          "zh": "输出紧凑单行 JSON，适合 JSONL 日志流"
        },
        {
          "hu": "Törli a cache-t",
          "en": "Clears cache",
          "zh": "清空缓存"
        },
        {
          "hu": "Színesíti a JSON-t",
          "en": "Colorizes JSON",
          "zh": "给 JSON 上色"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Egy esemény = egy sor, így `grep`, `jq` és log-gyűjtők könnyedén feldolgozzák.",
        "en": "One event per line makes streaming ingestion effortless.",
        "zh": "每行一条事件，方便流式采集与过滤。"
      }
    }
  },
  {
    "id": "git-automation",
    "num": 29,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Git automatizálás és pre-commit kapuk",
      "en": "Git Automation & Pre-Commit Gates",
      "zh": "Git 自动化与 Pre-Commit 门禁"
    },
    "summary": {
      "hu": "Ellenőrizd a staged fájlokat `git diff --cached --name-only`-val commit előtt.",
      "en": "Inspect staged files via `git diff --cached --name-only` before allowing commits.",
      "zh": "在提交前用 `git diff --cached --name-only` 检查暂存区文件。"
    },
    "agenticNote": {
      "hu": "A pre-commit kapu megakadályozza, hogy egy AI ágens véletlenül `.env` kulcsot vagy hibás szkriptet commitoljon.",
      "en": "Pre-commit gates stop coding agents from accidentally committing `.env` secrets or broken scripts.",
      "zh": "Pre-commit 门禁可防止编程智能体误提交 `.env` 密钥或损坏脚本。"
    },
    "code": "staged=\"$(git diff --cached --name-only -- '*.sh')\"\nif [[ -n \"$staged\" ]]; then\n  printf '%s\\n' \"$staged\" | xargs -I{} shellcheck \"{}\"\nfi\necho \"pre-commit OK\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "staged",
            "v": "weather.sh"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak a ténylegesen commitra váró `.sh` fájlokat kérdezi le.",
          "en": "Queries only `.sh` files staged for commit.",
          "zh": "仅检索已暂存的 `.sh` 文件。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "lint",
            "v": "passed"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak akkor futtatja a `shellcheck`-et, ha van staged szkript.",
          "en": "Runs `shellcheck` only when staged shell files exist.",
          "zh": "仅当存在暂存脚本时才执行 `shellcheck`。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "gate",
            "v": "green"
          }
        ],
        "out": [
          "pre-commit OK"
        ],
        "explain": {
          "hu": "0-s kilépési kóddal engedélyezi a commitot.",
          "en": "Exits 0 to permit the commit.",
          "zh": "退出码 0 放行本次提交。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit listáz a `git diff --cached --name-only`?",
        "en": "What does `git diff --cached --name-only` list?",
        "zh": "`git diff --cached --name-only` 会列出什么？"
      },
      "opts": [
        {
          "hu": "A staging (index) területen lévő módosított fájlneveket",
          "en": "Filenames currently staged in the Git index",
          "zh": "当前已暂存在 Git 索引中的文件名"
        },
        {
          "hu": "Az összes távoli ágat",
          "en": "All remote branches",
          "zh": "所有远程分支"
        },
        {
          "hu": "A törölt GitHub repókat",
          "en": "Deleted GitHub repos",
          "zh": "已删除的 GitHub 仓库"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így a hook csak az épp commitolandó változásokat ellenőrzi gyorsan.",
        "en": "Hooks stay fast by linting only staged files.",
        "zh": "钩子只需校验暂存文件，保持极速响应。"
      }
    }
  },
  {
    "id": "github-actions",
    "num": 30,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "GitHub Actions CI/CD futtatás",
      "en": "GitHub Actions CI/CD Workflows",
      "zh": "GitHub Actions CI/CD 工作流"
    },
    "summary": {
      "hu": "Integráld a Bash ellenőrző szkripteket YAML pipeline-ba pin-elt akcióverziókkal.",
      "en": "Wire Bash verification scripts into CI workflows with pinned action versions and strict shells.",
      "zh": "将 Bash 校验脚本接入 CI 工作流并固定 Action 版本。"
    },
    "agenticNote": {
      "hu": "A CI `shell: bash` alapból `set -eo pipefail`-lel fut, de a `-u`-t és `make verify`-t érdemes expliciten megadni.",
      "en": "GitHub Actions runs `bash -e {0}`; calling `make verify` ensures local and CI parity.",
      "zh": "GitHub Actions 默认以 `bash -e` 运行；调用 `make verify` 可保证本地与 CI 完全一致。"
    },
    "code": "# .github/workflows/ci.yml step:\nset -euo pipefail\necho \"::group::Verify Bash Academy\"\nshellcheck *.sh && bats tests/\necho \"::endgroup::\"",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "ui",
            "v": "collapsible group"
          }
        ],
        "out": [
          "::group::Verify Bash Academy"
        ],
        "explain": {
          "hu": "A `::group::` összecsukható szekciót nyit a GitHub Actions naplóban.",
          "en": "`::group::` creates a clean collapsible log group in GitHub Actions.",
          "zh": "`::group::` 在 GitHub Actions 日志中创建可折叠分组。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "verify",
            "v": "passed"
          }
        ],
        "out": [
          "::group::Verify Bash Academy",
          "shellcheck OK; 12 bats tests passed",
          "::endgroup::"
        ],
        "explain": {
          "hu": "A lint és teszt egyetlen determinisztikus kapuként fut.",
          "en": "Lint and tests run together as one deterministic gate.",
          "zh": "静态检查与单元测试作为统一门禁执行。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes a CI logikát repo-beli szkriptbe (`make verify`) tenni a YAML-be égetés helyett?",
        "en": "Why put CI commands in a repo script (`make verify`) instead of inline YAML?",
        "zh": "为什么应把 CI 逻辑放在仓库脚本（`make verify`）而非内联 YAML 中？"
      },
      "opts": [
        {
          "hu": "Helyben és ágensből is pontosan ugyanaz futtatható és tesztelhető",
          "en": "Developers and local agents can run and debug the exact same command locally",
          "zh": "开发者与本地智能体可运行并调试完全一致的命令"
        },
        {
          "hu": "A YAML nem támogatja a Bash-t",
          "en": "YAML cannot run Bash",
          "zh": "YAML 不支持 Bash"
        },
        {
          "hu": "Ingyenessé teszi a szervereket",
          "en": "Makes servers free",
          "zh": "让服务器免费"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Lokális-CI paritás nélkül órákat pazarolnál a 'push-and-pray' ciklusra.",
        "en": "Local/CI parity eliminates slow push-and-pray debugging loops.",
        "zh": "本地与 CI 一致性可消除低效的提交试错循环。"
      }
    }
  },
  {
    "id": "systemd-timers",
    "num": 31,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`systemd` szolgáltatások és időzítők",
      "en": "`systemd` Services & Timers",
      "zh": "`systemd` 服务与定时器"
    },
    "summary": {
      "hu": "Ütemezz megbízható háttérfeladatokat `OnCalendar`, `Restart=on-failure` és `journalctl` naplóval.",
      "en": "Schedule resilient jobs with `OnCalendar`, `Restart=on-failure`, and `journalctl`.",
      "zh": "用 `OnCalendar`、`Restart=on-failure` 与 `journalctl` 调度高可靠任务。"
    },
    "agenticNote": {
      "hu": "A `systemd` memóriakorlát (`MemoryMax=256M`) megvédi a hostot az elszabadult ágens-szkriptektől.",
      "en": "`systemd` resource quotas (`MemoryMax=256M`) sandbox runaway agent workers on Linux hosts.",
      "zh": "`systemd` 资源配额（`MemoryMax=256M`）可约束失控智能体进程的内存占用。"
    },
    "code": "# /etc/systemd/system/weather-sync.service\n[Service]\nType=oneshot\nMemoryMax=256M\nExecStart=/usr/local/bin/weather.sh --json",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "Type",
            "v": "oneshot"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Időzített szkriptekhez a `Type=oneshot` a megfelelő.",
          "en": "`Type=oneshot` fits short-lived scheduled scripts.",
          "zh": "`Type=oneshot` 适用于短时定时脚本。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "cgroup",
            "v": "MemoryMax=256M"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A kernel cgroup v2 korlátozza a maximális RAM használatot.",
          "en": "Kernel cgroup v2 enforces a hard 256MB memory ceiling.",
          "zh": "内核 cgroup v2 强制执行 256MB 内存上限。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "exec",
            "v": "weather.sh --json"
          }
        ],
        "out": [
          "systemd: weather-sync.service succeeded (0.04s)"
        ],
        "explain": {
          "hu": "A kimenet automatikusan a `journald`-be kerül.",
          "en": "Output is captured automatically in `journald`.",
          "zh": "输出自动采集至 `journald`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen előnye van a `systemd` timernek a klasszikus `cron`-nal szemben?",
        "en": "What advantage do `systemd` timers have over classic `cron`?",
        "zh": "相比传统 `cron`，`systemd` 定时器有何优势？"
      },
      "opts": [
        {
          "hu": "Beépített `journalctl` naplózás, cgroup erőforrás-korlátok és függőségkezelés",
          "en": "Built-in `journalctl` logs, cgroup resource limits, and service dependencies",
          "zh": "内置 `journalctl` 日志、cgroup 资源限制与服务依赖管理"
        },
        {
          "hu": "Nem igényel Linux kernelt",
          "en": "Does not require Linux",
          "zh": "无需 Linux 内核"
        },
        {
          "hu": "Csak évente egyszer fut",
          "en": "Runs only once a year",
          "zh": "每年只运行一次"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `systemd` timer egységes megfigyelhetőséget és cgroup védelmet ad.",
        "en": "Timers inherit full unit observability and resource isolation.",
        "zh": "定时器天然具备统一可观测性与资源隔离能力。"
      }
    }
  },
  {
    "id": "checksum-verify",
    "num": 32,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Letöltés és SHA-256 ellenőrzés",
      "en": "Supply-Chain SHA-256 Verification",
      "zh": "供应链 SHA-256 校验"
    },
    "summary": {
      "hu": "Soha ne futtass `curl | bash`-t — töltsd le, ellenőrizd `sha256sum -c`-vel, majd telepíts.",
      "en": "Never blindly run `curl | bash` — download, verify `sha256sum -c`, then execute.",
      "zh": "绝不盲目执行 `curl | bash`——先下载并用 `sha256sum -c` 校验再执行。"
    },
    "agenticNote": {
      "hu": "Az ágensek nem futtathatnak ellenőrizetlen külső binárisokat: a kriptográfiai hash kötelező kapu.",
      "en": "Agents must verify cryptographic checksums before executing any downloaded toolchain.",
      "zh": "智能体在运行任何下载工具前必须校验加密哈希值。"
    },
    "code": "expected=\"e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855\"\nprintf '%s  %s\\n' \"$expected\" \"/tmp/tool.tar.gz\" | sha256sum -c -",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "sha256",
            "v": "pinned"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A várt SHA-256 kivonat a repóban rögzítve van.",
          "en": "Expected SHA-256 digest is pinned in version control.",
          "zh": "期望的 SHA-256 摘要固定在版本库中。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "verify",
            "v": "OK"
          }
        ],
        "out": [
          "/tmp/tool.tar.gz: OK"
        ],
        "explain": {
          "hu": "Eltérés esetén a `sha256sum -c` nem-nulla kóddal azonnal megállítja a telepítést.",
          "en": "On mismatch, `sha256sum -c` exits non-zero and aborts installation.",
          "zh": "若哈希不匹配，`sha256sum -c` 返回非零码立即中止安装。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes a `curl -s https://... | bash` parancs?",
        "en": "Why is `curl -s https://... | bash` dangerous?",
        "zh": "为什么 `curl -s https://... | bash` 很危险？"
      },
      "opts": [
        {
          "hu": "Integritás-ellenőrzés nélkül futtat távoli kódot, és félbeszakadt letöltésnél csonka szkriptet hajt végre",
          "en": "Executes unverified remote code and can run a truncated script if the stream drops",
          "zh": "未经完整性校验即执行远端代码，断流时还可能执行半截脚本"
        },
        {
          "hu": "Túl lassú",
          "en": "Too slow",
          "zh": "速度太慢"
        },
        {
          "hu": "Nem működik HTTPS-en",
          "en": "Does not work over HTTPS",
          "zh": "不支持 HTTPS"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig tölts le ideiglenes fájlba és ellenőrizz SHA-256 hash-t.",
        "en": "Download to disk, verify SHA-256, then run.",
        "zh": "先落盘下载、校验 SHA-256，再执行。"
      }
    }
  },
  {
    "id": "disk-net-triage",
    "num": 33,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Szerver-diagnosztika (`df`, `du`, `ss`, `ps`)",
      "en": "Server Triage (`df`, `du`, `ss`, `ps`)",
      "zh": "服务器排障（`df`、`du`、`ss`、`ps`）"
    },
    "summary": {
      "hu": "Gyűjts gyors pillanatképet lemezről, portokról és top folyamatokról incidensnél.",
      "en": "Capture a fast snapshot of disk pressure, listening ports, and top processes during incidents.",
      "zh": "故障发生时快速采集磁盘、监听端口与高占用进程快照。"
    },
    "agenticNote": {
      "hu": "Read-only diagnosztikai parancsok alkotják az incidens-elemző SRE ágens biztonságos eszköztárát.",
      "en": "Read-only triage commands form the safe observation toolset of an SRE incident agent.",
      "zh": "只读诊断命令构成了 SRE 故障分析智能体的安全观测工具集。"
    },
    "code": "df -h / | awk 'NR==2 {printf \"disk=%s avail=%s\\n\",$5,$4}'\nps -eo pid,pcpu,comm --sort=-pcpu | head -n 4",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "disk",
            "v": "62% (48G avail)"
          }
        ],
        "out": [
          "disk=62% avail=48G"
        ],
        "explain": {
          "hu": "`df -h /` és `awk` egyetlen tömör sort ad a gyökérpartícióról.",
          "en": "`df -h /` piped to `awk` yields one concise disk summary.",
          "zh": "`df -h /` 配合 `awk` 输出简洁根分区摘要。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "top_cpu",
            "v": "3 procs"
          }
        ],
        "out": [
          "disk=62% avail=48G",
          "PID %CPU COMMAND",
          "412 18.2 node",
          "109  4.1 postgres"
        ],
        "explain": {
          "hu": "A `ps -eo` determinisztikus, nem-interaktív, szemben a `top`-pal.",
          "en": "`ps -eo` is non-interactive and script-friendly unlike default `top`.",
          "zh": "`ps -eo` 非交互且输出稳定，比默认 `top` 更适合脚本。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `ps -eo` az interaktív `top`-nál automatizált szkriptekben?",
        "en": "Why prefer `ps -eo` over interactive `top` in scripts?",
        "zh": "为什么自动化脚本中优先使用 `ps -eo` 而不是交互式 `top`？"
      },
      "opts": [
        {
          "hu": "Fix oszlopokat ad és azonnal kilép TTY nélkül is",
          "en": "Outputs fixed columns and exits immediately without needing a TTY",
          "zh": "列结构固定且无需 TTY 立即退出"
        },
        {
          "hu": "Több memóriát szabadít fel",
          "en": "Frees more memory",
          "zh": "释放更多内存"
        },
        {
          "hu": "Csak gyökérként fut",
          "en": "Runs only as root",
          "zh": "只能以 root 运行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az explicit `-eo pid,pcpu,comm` formátum megbízhatóan parse-olható.",
        "en": "Explicit `-eo` columns stay stable for downstream parsers.",
        "zh": "显式 `-eo` 列定义便于下游稳定解析。"
      }
    }
  },
  {
    "id": "tar-backup",
    "num": 34,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Atomikus mentés (`tar` + `mv`)",
      "en": "Atomic Backups (`tar` + `mv`)",
      "zh": "原子备份（`tar` + `mv`）"
    },
    "summary": {
      "hu": "Írj előbb `.part` fájlba, majd atomikus `mv`-vel nevezd át készre, hogy sose legyen félkész mentés.",
      "en": "Write to a `.part` temp archive, then atomically `mv` into place so consumers never read partial files.",
      "zh": "先写入 `.part` 临时归档，再通过原子 `mv` 就位，杜绝半成品读取。"
    },
    "agenticNote": {
      "hu": "Ágens artifactok és konfiguráció-mentések csak atomikus csere után válhatnak láthatóvá.",
      "en": "Agent artifacts and state snapshots should only become visible after an atomic rename.",
      "zh": "智能体产物与状态快照只有经原子重命名后才应对外可见。"
    },
    "code": "dest=\"/backups/state-2026.tar.gz\"\ntar -czf \"${dest}.part\" ./data\nmv -f \"${dest}.part\" \"$dest\"\necho \"atomic backup ready: $dest\"",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "writing",
            "v": ".part"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Tömörítés közben a célfájl még nem létezik félig kész állapotban.",
          "en": "While compressing, the final filename is untouched.",
          "zh": "压缩期间最终文件名不会被半成品污染。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "rename",
            "v": "atomic"
          }
        ],
        "out": [
          "atomic backup ready: /backups/state-2026.tar.gz"
        ],
        "explain": {
          "hu": "Azonos fájlrendszeren a `mv` atomikus `rename(2)` rendszerhívás.",
          "en": "On the same filesystem, `mv` performs an atomic `rename(2)` syscall.",
          "zh": "同一文件系统内 `mv` 是原子的 `rename(2)` 系统调用。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért írunk előbb `.part` fájlba és utána `mv`-zünk?",
        "en": "Why write to `.part` first and then `mv` to the final path?",
        "zh": "为什么先写 `.part` 再 `mv` 到最终路径？"
      },
      "opts": [
        {
          "hu": "Hogy egy másik folyamat sose olvashasson félig megírt/sérült archívumot",
          "en": "So concurrent readers never observe a half-written or corrupt archive",
          "zh": "确保并发读取方绝不会读到半写入或损坏的归档"
        },
        {
          "hu": "Mert a `tar` nem ismeri a `.gz`-t",
          "en": "Because `tar` does not support `.gz`",
          "zh": "因为 `tar` 不支持 `.gz`"
        },
        {
          "hu": "Kétszeresére növeli a tömörítést",
          "en": "Doubles compression ratio",
          "zh": "使压缩率翻倍"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az atomikus átnevezés minden megbízható fájl-alapú pipeline alapja.",
        "en": "Write-temp-then-rename is a foundational POSIX durability pattern.",
        "zh": "写临时文件再原子重命名是 POSIX 持久化基石模式。"
      }
    }
  },
  {
    "id": "getopt-cli",
    "num": 35,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Profi CLI opciókezelés (`getopts` / `--`)",
      "en": "Clean CLI Option Parsing (`getopts`)",
      "zh": "规范 CLI 参数解析（`getopts`）"
    },
    "summary": {
      "hu": "Támogass `-f`, `-v`, `-h` kapcsolókat és `--` elválasztót szabványos `getopts` ciklussal.",
      "en": "Parse flags cleanly with `getopts`, usage help, and `shift $((OPTIND - 1))`.",
      "zh": "用 `getopts` 与 `shift $((OPTIND - 1))` 规范解析选项与位置参数。"
    },
    "agenticNote": {
      "hu": "A kiszámítható `--help` és szigorú opció-validáció révén az AI ágens azonnal felfedezi az eszköz interfészét.",
      "en": "Consistent flags and clear usage errors let AI agents self-discover CLI tool interfaces.",
      "zh": "规范的选项与清晰的用法提示让 AI 智能体能准确调用 CLI 工具。"
    },
    "code": "verbose=0; file=\"\"\nwhile getopts \"vf:\" opt; do\n  case \"$opt\" in\n    v) verbose=1 ;;\n    f) file=\"$OPTARG\" ;;\n    *) exit 2 ;;\n  esac\ndone\nshift $((OPTIND - 1))\necho \"v=$verbose file=${file:-stdin}\"",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "optstring",
            "v": "vf:"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `:` az `f` után jelzi, hogy az `-f` kapcsoló értéket (`$OPTARG`) vár.",
          "en": "The colon after `f` indicates `-f` requires an argument in `$OPTARG`.",
          "zh": "`f:` 后的冒号表示 `-f` 必须携带参数存入 `$OPTARG`。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "shift",
            "v": "positional left"
          }
        ],
        "out": [
          "v=1 file=sensors.json"
        ],
        "explain": {
          "hu": "A `shift $((OPTIND - 1))` eltávolítja a feldolgozott kapcsolókat, meghagyva a pozíciós argumentumokat.",
          "en": "`shift $((OPTIND - 1))` leaves only positional arguments in `$@`.",
          "zh": "`shift $((OPTIND - 1))` 移除已解析选项，只保留位置参数。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelent a kettőspont a `getopts \"vf:\"` sztringben?",
        "en": "What does the colon mean in `getopts \"vf:\"`?",
        "zh": "`getopts \"vf:\"` 中的冒号代表什么？"
      },
      "opts": [
        {
          "hu": "Az `-f` kapcsoló kötelező argumentumot vár (amely `$OPTARG`-ba kerül)",
          "en": "`-f` requires an option argument stored in `$OPTARG`",
          "zh": "`-f` 必须带参数，值会存入 `$OPTARG`"
        },
        {
          "hu": "Az `-f` elavult",
          "en": "`-f` is deprecated",
          "zh": "`-f` 已废弃"
        },
        {
          "hu": "Az `-f` mindig szám",
          "en": "`-f` is always numeric",
          "zh": "`-f` 必须是数字"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Argumentum nélküli kapcsolóknál (pl. `-v`) nincs kettőspont.",
        "en": "Boolean flags like `-v` omit the colon.",
        "zh": "布尔开关（如 `-v`）后面不加冒号。"
      }
    }
  },
  {
    "id": "timeout-backoff",
    "num": 36,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Időkorlát (`timeout`) és exponenciális backoff",
      "en": "Hard `timeout` & Exponential Backoff",
      "zh": "硬超时（`timeout`）与指数退避"
    },
    "summary": {
      "hu": "Védj minden külső hívást kemény időkorláttal és korlátozott számú újrapróbálkozással.",
      "en": "Guard external commands with hard `timeout` ceilings and bounded exponential backoff.",
      "zh": "为所有外部调用加上硬 `timeout` 上限与有界指数退避。"
    },
    "agenticNote": {
      "hu": "Időkorlát nélkül egyetlen beragadt API-hívás képes megbénítani az egész ágens-munkafolyamatot.",
      "en": "Without bounded retries and `timeout`, one stalled endpoint can freeze an entire agent fleet.",
      "zh": "若缺少超时与有界重试，单个卡死接口就会拖垮整个智能体集群。"
    },
    "code": "retry() {\n  local attempt=1 max=3 delay=1\n  until timeout 5 \"$@\"; do\n    (( attempt >= max )) && return 1\n    sleep \"$delay\"; (( attempt++, delay *= 2 ))\n  done\n}\nretry echo \"probe ok\"",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "timeout",
            "v": "5s"
          },
          {
            "k": "attempt",
            "v": "1/3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`timeout 5` 5 másodperc után leállítja a beragadt parancsot (124-es kóddal).",
          "en": "`timeout 5` terminates a stalled command after 5s (exit code 124).",
          "zh": "`timeout 5` 在 5 秒后强制终止卡死命令（退出码 124）。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "backoff",
            "v": "1s -> 2s -> 4s"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Sikertelenségnél duplázódik a várakozás, de `max=3` után garantáltan megáll.",
          "en": "Delay doubles on failure and stops strictly after `max=3` attempts.",
          "zh": "失败时退避翻倍，超过 `max=3` 次立即停止。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "exit",
            "v": "0"
          }
        ],
        "out": [
          "probe ok"
        ],
        "explain": {
          "hu": "Sikeres próba azonnal 0-val tér vissza.",
          "en": "A passing probe exits 0 immediately.",
          "zh": "探测成功立即返回 0。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik kilépési kódot adja a GNU `timeout`, ha a parancs túllépte az időkeretet?",
        "en": "Which exit code does GNU `timeout` return when the time limit expires?",
        "zh": "GNU `timeout` 超时时返回哪个退出码？"
      },
      "opts": [
        {
          "hu": "124",
          "en": "124",
          "zh": "124"
        },
        {
          "hu": "0",
          "en": "0",
          "zh": "0"
        },
        {
          "hu": "404",
          "en": "404",
          "zh": "404"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A 124-es kód alapján a szkript meg tudja különböztetni az időtúllépést más hibáktól.",
        "en": "Exit code 124 distinguishes timeouts from normal command errors.",
        "zh": "退出码 124 可将超时与普通命令错误区分开。"
      }
    }
  },
  {
    "id": "llm-curl-cli",
    "num": 37,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "LLM API hívása Bash + `curl` + `jq`-val",
      "en": "Calling LLM APIs with Bash + `curl` + `jq`",
      "zh": "用 Bash + `curl` + `jq` 调用 LLM API"
    },
    "summary": {
      "hu": "Építs tiszta JSON kérést `--arg`-gal, küldd el `curl`-lel, és nyerd ki a választ `jq`-val.",
      "en": "Build a clean JSON payload with `jq --arg`, call any OpenAI/Gemini/LM Studio endpoint, and extract the reply.",
      "zh": "用 `jq --arg` 构建 JSON 请求体，调用 OpenAI/Gemini/LM Studio 接口并提取回答。"
    },
    "agenticNote": {
      "hu": "Nulla SDK függőséggel működik bármelyik konténerben vagy CI runnerben.",
      "en": "Zero SDK dependencies — works inside minimal containers and CI runners out of the box.",
      "zh": "零 SDK 依赖，在最小容器与 CI 环境中开箱即用。"
    },
    "code": "payload=\"$(jq -n --arg m \"gpt-4o-mini\" --arg q \"Summarize diff\" \\\n  '{model:$m, messages:[{role:\"user\",content:$q}]}')\"\nprintf '%s\\n' \"$payload\" | jq -r '.messages[0].content'",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "payload",
            "v": "valid JSON"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `jq -n` biztonságosan escape-eli a felhasználói promptot.",
          "en": "`jq -n` safely encodes arbitrary prompt text into JSON.",
          "zh": "`jq -n` 安全编码任意提示词为合法 JSON。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "extracted",
            "v": "Summarize diff"
          }
        ],
        "out": [
          "Summarize diff"
        ],
        "explain": {
          "hu": "A válasz mezőjét (`jq -r '.choices[0].message.content'`) ugyanígy olvassuk ki.",
          "en": "Response content is extracted identically via `jq -r`.",
          "zh": "同样用 `jq -r` 提取响应文本。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos a `jq -er` (`-e`) használata LLM JSON válaszok kinyerésénél?",
        "en": "Why use `jq -er` (`-e`) when extracting fields from LLM responses?",
        "zh": "解析 LLM 响应时为何推荐使用 `jq -er`（`-e`）？"
      },
      "opts": [
        {
          "hu": "Nem-nulla kilépési kódot ad, ha a kulcs hiányzik vagy `null`, így `set -e` elkapja",
          "en": "Exits non-zero if the field is missing or `null`, triggering `set -e`",
          "zh": "若字段缺失或为 `null` 则返回非零码，立即触发 `set -e`"
        },
        {
          "hu": "Több tokent generál",
          "en": "Generates more tokens",
          "zh": "生成更多 Token"
        },
        {
          "hu": "Titkosítja a választ",
          "en": "Encrypts the output",
          "zh": "加密输出"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`-e` nélkül a `null` sztring csendben továbbmenne a pipeline-ban.",
        "en": "Without `-e`, literal `null` would silently flow downstream.",
        "zh": "不加 `-e` 时，字面量 `null` 会静默流向下游。"
      }
    }
  },
  {
    "id": "llm-structured-pipe",
    "num": 38,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "Strukturált JSON séma-validálás CLI-ben",
      "en": "Validating Structured LLM JSON in CLI",
      "zh": "在 CLI 中校验结构化 LLM JSON"
    },
    "summary": {
      "hu": "Ellenőrizd az LLM kimenet kötelező mezőit és típusait `jq` sémával, mielőtt parancsot futtatsz.",
      "en": "Validate required keys and types of LLM JSON output with `jq` before triggering any side effect.",
      "zh": "在执行任何副作用前，用 `jq` 校验 LLM 输出的必填字段与类型。"
    },
    "agenticNote": {
      "hu": "Soha ne bízz vakon a modell kimenetében: séma-validálással állítsd meg a hallucinált mezőket.",
      "en": "Never trust raw model output: reject malformed or hallucinated actions at the schema gate.",
      "zh": "绝不盲信模型原始输出，在 Schema 门禁处拦截畸形或幻觉指令。"
    },
    "code": "reply='{\"action\":\"lint\",\"target\":\"weather.sh\"}'\nprintf '%s' \"$reply\" | jq -e '(.action | IN(\"lint\",\"test\")) and (.target | test(\"^[a-zA-Z0-9._/-]+$\"))' >/dev/null\necho \"action allowed\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "reply",
            "v": "action=lint"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Strukturált akció-javaslat az LLM-től.",
          "en": "Structured action proposal returned by the LLM.",
          "zh": "LLM 返回的结构化动作建议。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "allowlist",
            "v": "lint|test"
          },
          {
            "k": "path_regex",
            "v": "safe"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak engedélyezett művelet és biztonságos fájlnév (nincs `;` vagy `$(...)`) mehet át!",
          "en": "Only allowlisted actions and shell-safe path characters pass!",
          "zh": "仅放行白名单动作与安全路径字符（禁止 `;` 或 `$(...)`）！"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "gate",
            "v": "PASS"
          }
        ],
        "out": [
          "action allowed"
        ],
        "explain": {
          "hu": "Sikeres ellenőrzés után futtatható a determinisztikus eszköz.",
          "en": "Only after passing validation may the tool execute.",
          "zh": "校验通过后才允许执行确定性工具。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kell regex-szel szűrni a `target` mezőt az LLM JSON válaszában?",
        "en": "Why validate `target` against a strict regex in LLM JSON?",
        "zh": "为什么要用严格正则校验 LLM 返回的 `target` 字段？"
      },
      "opts": [
        {
          "hu": "Megakadályozza a path-traversal (`../`) és parancs-injekciós karaktereket",
          "en": "Blocks path traversal (`../`) and shell metacharacters",
          "zh": "阻断路径穿越（`../`）与 Shell 元字符注入"
        },
        {
          "hu": "Rövidíti a JSON-t",
          "en": "Shortens JSON",
          "zh": "缩短 JSON"
        },
        {
          "hu": "Gyorsítja a hálózatot",
          "en": "Speeds up HTTP",
          "zh": "加快 HTTP"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Allowlist + szigorú karakterkészlet a CLI ágensbiztonság alapszabálya.",
        "en": "Allowlists plus strict character validation are foundational for CLI agent safety.",
        "zh": "白名单与严格字符集校验是 CLI 智能体安全的底线。"
      }
    }
  },
  {
    "id": "llm-eval-harness",
    "num": 39,
    "track": "llm",
    "tier": "free",
    "title": {
      "hu": "CLI Eval & Diff összehasonlító futtató",
      "en": "CLI Prompt Eval & Regression Harness",
      "zh": "CLI 提示词评测与回归框架"
    },
    "summary": {
      "hu": "Futtass JSONL tesztkészletet több prompt-változaton és számolj pontossági arányt Bash + `jq`-val.",
      "en": "Run a JSONL eval set across prompt versions and compute pass rates with Bash + `jq`.",
      "zh": "用 Bash + `jq` 对 JSONL 评测集跑回归并统计通过率。"
    },
    "agenticNote": {
      "hu": "Minden prompt-módosítás mérhető CI regressziós tesztté válik.",
      "en": "Turns every prompt tweak into a measurable CI regression check.",
      "zh": "让每次提示词改动都成为可度量的 CI 回归检查。"
    },
    "code": "pass=0; total=0\nwhile IFS= read -r row; do\n  (( total++ ))\n  got=\"$(jq -r '.got' <<< \"$row\")\"; exp=\"$(jq -r '.exp' <<< \"$row\")\"\n  [[ \"$got\" == \"$exp\" ]] && (( pass++ ))\ndone <<< $'{\"got\":\"Hill\",\"exp\":\"Hill\"}\\n{\"got\":\"Park\",\"exp\":\"Park\"}'\necho \"eval score: ${pass}/${total}\"",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "format",
            "v": "JSONL"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Soronként olvassuk a JSONL eval eseteket.",
          "en": "Streams one JSONL evaluation case per iteration.",
          "zh": "逐行流式读取 JSONL 评测用例。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "pass",
            "v": "2"
          },
          {
            "k": "total",
            "v": "2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Pontos egyezést vizsgálunk az elvárt és kapott kimenet között.",
          "en": "Compares expected vs observed outputs deterministically.",
          "zh": "确定性比对期望输出与实际输出。"
        }
      },
      {
        "line": 6,
        "state": [
          {
            "k": "score",
            "v": "100%"
          }
        ],
        "out": [
          "eval score: 2/2"
        ],
        "explain": {
          "hu": "Küszöbérték alatt (`pass < total`) a CI pirosra válthat.",
          "en": "CI can fail the PR if `pass < total`.",
          "zh": "若 `pass < total`，CI 即可直接拦截 PR。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért hasznos a JSONL formátum CLI eval tesztekhez?",
        "en": "Why is JSONL ideal for CLI evaluation datasets?",
        "zh": "为何 JSONL 非常适合 CLI 评测数据集？"
      },
      "opts": [
        {
          "hu": "Soronként streamelhető `while IFS= read -r` és `jq` segítségével nagy memóriaigény nélkül",
          "en": "Streams line-by-line with `while IFS= read -r` and `jq` without loading the whole file",
          "zh": "可结合 `while IFS= read -r` 与 `jq` 逐行流式处理，无需全量加载"
        },
        {
          "hu": "Csak 2 sort engedélyez",
          "en": "Allows only 2 lines",
          "zh": "仅允许两行"
        },
        {
          "hu": "Nem támogatja az UTF-8-at",
          "en": "Does not support UTF-8",
          "zh": "不支持 UTF-8"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A JSONL a modern adat- és AI-eval pipeline-ok szabványos csereformátuma.",
        "en": "JSONL is the standard interchange format for AI eval pipelines.",
        "zh": "JSONL 是现代数据与 AI 评测流水线的标准格式。"
      }
    }
  },
  {
    "id": "weather-1-model",
    "num": 40,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 1: Szenzor-adatmodell (`empty` vs `0`)",
      "en": "Weather 1: Sensor Model (`empty` vs `0`)",
      "zh": "气象站 1：传感器模型（`empty` 对比 `0`）"
    },
    "summary": {
      "hu": "Ábrázold a három mérőállomást úgy, hogy a kikapcsolt szenzor üres (`\"\"`), a `0` pedig valós fagyáspont.",
      "en": "Represent three stations where offline is empty (`\"\"`) and `0` is a real freezing reading.",
      "zh": "建模三座站点：离线用空值 `\"\"`，`0` 为真实冰点读数。"
    },
    "agenticNote": {
      "hu": "A DevOps telemetria leggyakoribb hibája az üres/null mező 0-ra konvertálása riasztásoknál.",
      "en": "Converting missing telemetry to `0` is the #1 bug in DevOps alerting scripts.",
      "zh": "将缺失遥测强转为 `0` 是 DevOps 告警脚本中最常见的缺陷。"
    },
    "code": "hill=\"-7\"; park=\"-2\"; lake=\"\"\nfor pair in \"Hill:$hill\" \"Park:$park\" \"Lake:$lake\"; do\n  name=\"${pair%%:*}\"; val=\"${pair#*:}\"\n  [[ -n \"$val\" ]] && echo \"$name: ${val}C\" || echo \"$name: OFFLINE\"\ndone",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "hill",
            "v": "-7"
          },
          {
            "k": "park",
            "v": "-2"
          },
          {
            "k": "lake",
            "v": "empty"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `lake` üres sztring (`empty`), jelezve az offline állapotot.",
          "en": "`lake` is empty (`\"\"`), clearly marking it offline.",
          "zh": "`lake` 为空字符串，明确标记离线。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "split",
            "v": "param expansion"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`%%:*` és `#*:` gyorsan, külső folyamat nélkül bontja szét a `Név:Érték` párt.",
          "en": "`%%:*` and `#*:` split `Name:Value` in-process without forking `cut`.",
          "zh": "`%%:*` 与 `#*:` 在进程内切分键值，无需 fork 外部命令。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "status",
            "v": "2 online, 1 offline"
          }
        ],
        "out": [
          "Hill: -7C",
          "Park: -2C",
          "Lake: OFFLINE"
        ],
        "explain": {
          "hu": "`[[ -n \"$val\" ]]` pontosan elkülöníti az élő mérést az offline szenzortól.",
          "en": "`[[ -n \"$val\" ]]` cleanly distinguishes live readings from offline sensors.",
          "zh": "`[[ -n \"$val\" ]]` 精准区分在线读数与离线状态。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik kifejezés igaz a `val=\"0\"` értékre, de hamis a `val=\"\"` értékre?",
        "en": "Which test is true for `val=\"0\"` and false for `val=\"\"`?",
        "zh": "哪个测试对 `val=\"0\"` 为真而对 `val=\"\"` 为假？"
      },
      "opts": [
        {
          "hu": "`[[ -n \"$val\" ]]`",
          "en": "`[[ -n \"$val\" ]]`",
          "zh": "`[[ -n \"$val\" ]]`"
        },
        {
          "hu": "`(( val != 0 ))`",
          "en": "`(( val != 0 ))`",
          "zh": "`(( val != 0 ))`"
        },
        {
          "hu": "`[[ -z \"$val\" ]]`",
          "en": "`[[ -z \"$val\" ]]`",
          "zh": "`[[ -z \"$val\" ]]`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`-n` azt ellenőrzi, hogy a sztring hossza nagyobb-e nullánál (`\"0\"` hossza 1!).",
        "en": "`-n` checks non-zero string length — `\"0\"` has length 1!",
        "zh": "`-n` 检测字符串长度是否大于 0（`\"0\"` 长度为 1）。"
      }
    }
  },
  {
    "id": "weather-2-validate",
    "num": 41,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 2: Szigorú bemenet-validálás",
      "en": "Weather 2: Strict Numeric Validation",
      "zh": "气象站 2：严格数值校验"
    },
    "summary": {
      "hu": "Fogadj el csak opcionális `-` előjelű egész számokat vagy üres sztringet regex-szel.",
      "en": "Accept only signed integers or empty strings using `[[ $val =~ ^-?[0-9]+$ ]]`.",
      "zh": "用 `[[ $val =~ ^-?[0-9]+$ ]]` 仅接受带符号整数或空值。"
    },
    "agenticNote": {
      "hu": "Megakadályozza, hogy korrupt CSV vagy ágens-bemenet aritmetikai hibát okozzon.",
      "en": "Prevents corrupted sensor strings or untrusted agent args from breaking arithmetic.",
      "zh": "防止损坏的传感器文本或不可信参数导致算术崩溃。"
    },
    "code": "is_int() { [[ \"$1\" =~ ^-?[0-9]+$ ]]; }\nfor v in \"0\" \"-7\" \"\" \"NaN\"; do\n  if [[ -z \"$v\" ]]; then echo \"empty -> offline\"\n  elif is_int \"$v\"; then echo \"$v -> valid\"\n  else echo \"$v -> rejected\"; fi\ndone",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "regex",
            "v": "^-?[0-9]+$"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Bash `=~` regex pontosan egész számokra illeszkedik (nem kell idézőjel a regex köré).",
          "en": "Bash `=~` matches signed integers cleanly (leave the regex unquoted).",
          "zh": "Bash `=~` 匹配带符号整数（正则本身不加引号）。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "checked",
            "v": "4 inputs"
          }
        ],
        "out": [
          "0 -> valid",
          "-7 -> valid",
          "empty -> offline",
          "NaN -> rejected"
        ],
        "explain": {
          "hu": "`0` és `-7` érvényes, `\"\"` offline, `NaN` elutasítva.",
          "en": "`0` and `-7` pass, empty is offline, and `NaN` is rejected.",
          "zh": "`0` 与 `-7` 合法，空值为离线，`NaN` 被拒绝。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért nem szabad idézőjelbe tenni a jobb oldali regexet `[[ $x =~ ... ]]` esetén?",
        "en": "Why must the regex on the right side of `[[ $x =~ ... ]]` stay unquoted?",
        "zh": "为什么 `[[ $x =~ ... ]]` 右侧的正则表达式不能加引号？"
      },
      "opts": [
        {
          "hu": "Idézőjelben a Bash szó szerinti szövegként keresi, nem reguláris kifejezésként",
          "en": "Quoting forces literal string matching instead of regex matching",
          "zh": "加引号后会按字面字符串匹配而非正则匹配"
        },
        {
          "hu": "Szintaktikai hibát ad",
          "en": "Causes a syntax error",
          "zh": "导致语法错误"
        },
        {
          "hu": "Törli a változót",
          "en": "Clears the variable",
          "zh": "清空变量"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ha változóba teszed (`re='^-?[0-9]+$'`), akkor `[[ $x =~ $re ]]` a legtisztább forma.",
        "en": "Store the regex in a variable (`re='^-?[0-9]+$'`) and write `[[ $x =~ $re ]]`.",
        "zh": "最佳实践是将正则存入变量 `re` 再写 `[[ $x =~ $re ]]`。"
      }
    }
  },
  {
    "id": "weather-3-filter",
    "num": 42,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 3: Online állomások szűrése `jq`-val",
      "en": "Weather 3: Filtering Online Stations with `jq`",
      "zh": "气象站 3：用 `jq` 筛选在线站点"
    },
    "summary": {
      "hu": "Szűrd ki a `null` értékű szenzorokat egyetlen JSON folyamban.",
      "en": "Drop `null` sensors while keeping `0` and negative temperatures intact.",
      "zh": "在 JSON 流中剔除 `null` 传感器，完整保留 `0` 与零下温度。"
    },
    "agenticNote": {
      "hu": "A szűrt tömb közvetlenül átadható riasztási vagy dashboard modulnak.",
      "en": "The filtered JSON array feeds downstream alert evaluators cleanly.",
      "zh": "过滤后的 JSON 数组可直接供告警模块消费。"
    },
    "code": "data='[{\"s\":\"Hill\",\"t\":-7},{\"s\":\"Park\",\"t\":-2},{\"s\":\"Lake\",\"t\":null}]'\nprintf '%s' \"$data\" | jq '[.[] | select(.t != null)]'",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "raw",
            "v": "3 stations"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Hideghullám: minden online állomás 0 fok alatt, a tópart offline (`null`).",
          "en": "Cold snap: both active stations are below zero while Lake is `null`.",
          "zh": "寒潮场景：两座在线站均在零下，湖畔站为 `null`。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "online",
            "v": "2 stations"
          }
        ],
        "out": [
          "[{\"s\":\"Hill\",\"t\":-7},{\"s\":\"Park\",\"t\":-2}]"
        ],
        "explain": {
          "hu": "A `lake` kikerül, mielőtt a maximum-keresés elindulna.",
          "en": "`Lake` is removed before any max/warmest calculation runs.",
          "zh": "`Lake` 在求最大值前已被剔除。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történne, ha `null`-t `0`-val helyettesítenénk a `(-7, -2, null)` bemeneten?",
        "en": "What bug occurs if `null` is replaced with `0` on `(-7, -2, null)`?",
        "zh": "若把 `(-7, -2, null)` 中的 `null` 替换成 `0` 会引发什么缺陷？"
      },
      "opts": [
        {
          "hu": "A kikapcsolt `Lake` (0°C) hamisan legyőzné a valódi `-2°C`-os `Park`-ot!",
          "en": "Offline `Lake` (0°C) would falsely beat active `Park` (-2°C)!",
          "zh": "离线 `Lake`（0°C）会错误地击败真实在线的 `Park`（-2°C）！"
        },
        {
          "hu": "Semmi gond nem történne",
          "en": "Nothing wrong happens",
          "zh": "不会有任何问题"
        },
        {
          "hu": "A `jq` összeomlana",
          "en": "`jq` would crash",
          "zh": "`jq` 会崩溃"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A 0°C valós hőmérséklet — sosem helyettesítheti a hiányzó adatot!",
        "en": "0°C is a real temperature — never use it as a sentinel for missing data!",
        "zh": "0°C 是真实温度，绝不能作为缺失值的哨兵！"
      }
    }
  },
  {
    "id": "weather-4-warmest",
    "num": 43,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 4: Legmelegebb aktív állomás és döntetlen",
      "en": "Weather 4: Warmest Station & Tie-Breaking",
      "zh": "气象站 4：最暖站点与平局处理"
    },
    "summary": {
      "hu": "Keresd meg a legmelegebb aktív állomást tiszta Bash ciklussal és determinisztikus döntetlen-szabállyal.",
      "en": "Find the warmest online station in pure Bash with deterministic tie handling.",
      "zh": "用纯 Bash 循环找出最暖在线站点并确定性处理平局。"
    },
    "agenticNote": {
      "hu": "Determinisztikus döntetlen-kezelés nélkül a tesztek és ágens-összehasonlítások ingadoznának.",
      "en": "Deterministic tie-breaking keeps regression tests and agent diffs reproducible.",
      "zh": "确定性平局规则能保证回归测试与智能体比对结果稳定。"
    },
    "code": "best_name=\"\"; best_temp=\"\"\nfor pair in \"Hill:0\" \"Park:-4\" \"Lake:\"; do\n  n=\"${pair%%:*}\"; t=\"${pair#*:}\"\n  [[ -z \"$t\" ]] && continue\n  if [[ -z \"$best_temp\" ]] || (( t > best_temp )); then\n    best_name=\"$n\"; best_temp=\"$t\"\n  fi\ndone\necho \"${best_name:-NONE} (${best_temp:-empty})\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "best_temp",
            "v": "empty"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `best_temp` üresről indul — NEM 0-ról!",
          "en": "`best_temp` starts empty — NOT at 0!",
          "zh": "`best_temp` 初始为空，绝不初始化为 0！"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "best",
            "v": "Hill (0)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az első aktív állomás (`Hill:0`) beállítja a kiinduló maximumot.",
          "en": "The first online station (`Hill:0`) seeds the maximum.",
          "zh": "首个在线站（`Hill:0`）成为初始最大值。"
        }
      },
      {
        "line": 8,
        "state": [
          {
            "k": "winner",
            "v": "Hill (0)"
          }
        ],
        "out": [
          "Hill (0)"
        ],
        "explain": {
          "hu": "`0 > -4` igaz, `Lake` üresen átugorva — `Hill (0)` győz!",
          "en": "`0 > -4` holds and offline `Lake` is skipped — `Hill (0)` wins!",
          "zh": "`0 > -4` 成立且跳过离线 `Lake`，`Hill (0)` 胜出！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért nem szabad `best_temp=0`-val inicializálni a maximum-keresést?",
        "en": "Why must you never initialize `best_temp=0`?",
        "zh": "为什么绝不能把 `best_temp` 初始化为 `0`？"
      },
      "opts": [
        {
          "hu": "Mert fagyhullámban (`-7`, `-2`) egyetlen valódi mérés sem haladná meg a 0-t",
          "en": "In a cold snap (`-7`, `-2`), no real reading would exceed 0",
          "zh": "寒潮下（`-7`、`-2`）没有任何真实读数能超过 0"
        },
        {
          "hu": "Mert a Bash nem ismeri a 0-t",
          "en": "Bash doesn't support 0",
          "zh": "Bash 不支持 0"
        },
        {
          "hu": "Mert lassabb a ciklus",
          "en": "Makes the loop slower",
          "zh": "拖慢循环"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az üres kezdeti állapot (`[[ -z \"$best_temp\" ]]`) minden hőmérsékleti tartományban helyes.",
        "en": "Starting with empty `best_temp` works for arbitrarily cold temperatures.",
        "zh": "空初始状态在任意低温下都完全正确。"
      }
    }
  },
  {
    "id": "weather-5-outage",
    "num": 44,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 5: Teljes kimaradás és kilépési szerződés",
      "en": "Weather 5: Total Outage & Exit Contract",
      "zh": "气象站 5：全站离线与退出码契约"
    },
    "summary": {
      "hu": "Ha minden szenzor offline, adj vissza tiszta `null` JSON-t és dokumentált kilépési kódot.",
      "en": "When every sensor is offline, return clean `null` JSON and a documented status contract.",
      "zh": "所有传感器离线时，返回规范 `null` JSON 与明确的状态契约。"
    },
    "agenticNote": {
      "hu": "Így a felügyelő ágens megkülönbözteti a 'minden szenzor leállt' állapotot a szkript-hibától.",
      "en": "Lets monitoring agents distinguish total sensor outage from a script crash.",
      "zh": "让监控智能体能区分全站离线与脚本本身崩溃。"
    },
    "code": "active='[]'\nif [[ \"$(jq 'length' <<< \"$active\")\" -eq 0 ]]; then\n  jq -cn '{status:\"outage\", warmest:null, online:0}'\n  exit 0\nfi",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "online",
            "v": "0"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Üres online szenzorlista teljes áramszünetnél.",
          "en": "Empty active array representing total outage.",
          "zh": "全站断电时的空在线数组。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "json",
            "v": "warmest:null"
          }
        ],
        "out": [
          "{\"status\":\"outage\",\"warmest\":null,\"online\":0}"
        ],
        "explain": {
          "hu": "Explicit `status:\"outage\"` és `warmest:null` kimenet.",
          "en": "Emits explicit `status:\"outage\"` and `warmest:null`.",
          "zh": "显式输出 `status:\"outage\"` 与 `warmest:null`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit kell visszaadnia a `warmest` mezőnek teljes kimaradásnál?",
        "en": "What should `warmest` contain during a total sensor outage?",
        "zh": "全站离线时 `warmest` 字段应返回什么？"
      },
      "opts": [
        {
          "hu": "JSON `null` (és explicit `status: \"outage\"`)",
          "en": "JSON `null` (with explicit `status: \"outage\"`)",
          "zh": "JSON `null`（配合显式 `status: \"outage\"`）"
        },
        {
          "hu": "`0`",
          "en": "`0`",
          "zh": "`0`"
        },
        {
          "hu": "`-999`",
          "en": "`-999`",
          "zh": "`-999`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `null` gépileg egyértelmű, szemben a varázsszámokkal (`0` vagy `-999`).",
        "en": "`null` is unambiguous compared to magic numbers like `0` or `-999`.",
        "zh": "相比 `0` 或 `-999` 等魔数，`null` 语义唯一且无歧义。"
      }
    }
  },
  {
    "id": "weather-6-capstone",
    "num": 45,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Weather 6: Teljes Weather Report CLI (Capstone)",
      "en": "Weather 6: Build the Weather Report CLI (Capstone)",
      "zh": "气象站 6：构建完整气象报告 CLI（综合实战）"
    },
    "summary": {
      "hu": "Állítsd össze az éles `weather.sh` eszközt `set -euo pipefail`, `jq` és `empty` vs `0°C` garanciával.",
      "en": "Assemble the production `weather.sh` CLI with `set -euo pipefail`, `jq`, and strict `empty` vs `0°C` handling.",
      "zh": "用 `set -euo pipefail` 与 `jq` 构建生产级 `weather.sh`，严格区分 `empty` 与 `0°C`。"
    },
    "agenticNote": {
      "hu": "Ez a szkript közvetlenül becsomagolható MCP eszközként vagy CI health-check lépésként.",
      "en": "This exact CLI wraps directly as an MCP tool or production CI telemetry check.",
      "zh": "该脚本可直接封装为 MCP 工具或生产 CI 遥测检查步骤。"
    },
    "code": "#!/usr/bin/env bash\nset -euo pipefail\nhill=\"${1:-}\"; park=\"${2:-}\"; lake=\"${3:-}\"\njq -cn --arg h \"$hill\" --arg p \"$park\" --arg l \"$lake\" '\n  [{n:\"Hill\",t:$h},{n:\"Park\",t:$p},{n:\"Lake\",t:$l}]\n  | map(select(.t != \"\") | .t |= tonumber)\n  | if length == 0 then {status:\"outage\", warmest:null}\n    else (max_by(.t)) as $w | {status:\"ok\", online:length, warmest:$w} end'",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "args",
            "v": "hill=-7 park=-2 lake=empty"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A bemeneti argumentumok üres sztringként (`\"\"`) fogadják az offline szenzort.",
          "en": "Positional args accept empty string (`\"\"`) for any offline sensor.",
          "zh": "位置参数以空字符串 `\"\"` 接收任意离线站点。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "filter",
            "v": "select(.t != \"\")"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak a nem üres mérések alakulnak számmá (`tonumber`), így `\"0\"` -> `0`, `\"\"` pedig kiszűrődik!",
          "en": "Only non-empty strings convert via `tonumber`, keeping `0` and dropping `\"\"`!",
          "zh": "仅非空字符串经 `tonumber` 转为数字，保留 `0` 并剔除 `\"\"`！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "result",
            "v": "Park (-2C)"
          }
        ],
        "out": [
          "{\"status\":\"ok\",\"online\":2,\"warmest\":{\"n\":\"Park\",\"t\":-2}}"
        ],
        "explain": {
          "hu": "Fagyhullámban a `Park (-2°C)` nyer; teljes kimaradásban `{status:\"outage\", warmest:null}`.",
          "en": "In a cold snap `Park (-2°C)` wins; total outage cleanly emits `warmest:null`.",
          "zh": "寒潮下 `Park (-2°C)` 胜出；全站离线则优雅输出 `warmest:null`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ad vissza a `weather.sh` a `\"0\" \"-4\" \"\"` bemenetre?",
        "en": "What does `weather.sh` return for inputs `\"0\" \"-4\" \"\"`?",
        "zh": "传入 `\"0\" \"-4\" \"\"` 时 `weather.sh` 返回什么？"
      },
      "opts": [
        {
          "hu": "`warmest: {n: \"Hill\", t: 0}` és `online: 2`",
          "en": "`warmest: {n: \"Hill\", t: 0}` with `online: 2`",
          "zh": "`warmest: {n: \"Hill\", t: 0}` 且 `online: 2`"
        },
        {
          "hu": "`warmest: {n: \"Lake\", t: 0}`",
          "en": "`warmest: {n: \"Lake\", t: 0}`",
          "zh": "`warmest: {n: \"Lake\", t: 0}`"
        },
        {
          "hu": "`status: \"outage\"`",
          "en": "`status: \"outage\"`",
          "zh": "`status: \"outage\"`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `Hill` valódi `0°C` mérése megelőzi a `-4°C`-ot, miközben az üres `Lake` kimarad.",
        "en": "`Hill`'s real `0°C` beats `-4°C`, while empty `Lake` is excluded.",
        "zh": "`Hill` 的真实 `0°C` 胜过 `-4°C`，而空值 `Lake` 被正确排除。"
      }
    }
  },
  {
    "id": "agent-react-loop",
    "num": 46,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "ReAct eszköz-hívó ágens hurok Bash-ban",
      "en": "ReAct Tool-Calling Loop in Bash",
      "zh": "用 Bash 构建 ReAct 工具调用循环"
    },
    "summary": {
      "hu": "Implementálj korlátozott lépésszámú (`MAX_STEPS=5`) Reason-Act-Observe hurkot determinisztikus CLI eszközökkel.",
      "en": "Implement a bounded (`MAX_STEPS=5`) Reason-Act-Observe loop dispatching deterministic CLI tools.",
      "zh": "用确定性 CLI 工具实现有步数上限（`MAX_STEPS=5`）的推理-行动-观察循环。"
    },
    "agenticNote": {
      "hu": "Minden iteráció JSONL naplót ír, és `MAX_STEPS` megakadályozza a végtelen token-égetést.",
      "en": "Every step logs JSONL telemetry while `MAX_STEPS` caps runaway token spend.",
      "zh": "每步输出 JSONL 遥测，并用 `MAX_STEPS` 严格限制 Token 消耗。"
    },
    "code": "MAX_STEPS=5\nfor (( step=1; step<=MAX_STEPS; step++ )); do\n  action=\"$(decide_next \"$step\")\"\n  [[ \"$action\" == \"FINISH\" ]] && { echo \"done at step $step\"; break; }\n  obs=\"$(run_tool \"$action\" 2>&1)\" || obs=\"ERR:$obs\"\n  echo \"step=$step action=$action obs=$obs\"\ndone",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "budget",
            "v": "MAX_STEPS=5"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Szigorú cikluskorlát minden autonóm ágenshez.",
          "en": "Hard step budget guards every autonomous loop.",
          "zh": "硬步数预算守护每个自主循环。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "obs",
            "v": "captured stderr+stdout"
          }
        ],
        "out": [
          "step=1 action=shellcheck obs=OK"
        ],
        "explain": {
          "hu": "A `|| obs=\"ERR:$obs\"` visszajuttatja a hibát a modellnek, ahelyett hogy összeomlana.",
          "en": "`|| obs=\"ERR:$obs\"` feeds tool errors back to the agent instead of crashing.",
          "zh": "`|| obs=\"ERR:$obs\"` 将工具报错反馈给智能体而非直接崩溃。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "status",
            "v": "FINISH"
          }
        ],
        "out": [
          "step=1 action=shellcheck obs=OK",
          "done at step 2"
        ],
        "explain": {
          "hu": "A `FINISH` szignál tisztán lezárja a hurkot.",
          "en": "`FINISH` exits the ReAct loop cleanly.",
          "zh": "`FINISH` 干净终止 ReAct 循环。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kötelező a `MAX_STEPS` korlát egy ReAct ágens hurokban?",
        "en": "Why is a `MAX_STEPS` cap mandatory in a ReAct loop?",
        "zh": "为什么 ReAct 循环中必须设置 `MAX_STEPS` 上限？"
      },
      "opts": [
        {
          "hu": "Megakadályozza a végtelen ciklust és az elszabadult API költséget",
          "en": "Prevents infinite retry loops and runaway API/compute costs",
          "zh": "防止死循环与失控的 API/算力开销"
        },
        {
          "hu": "Csak 5 sort tud a Bash",
          "en": "Bash only supports 5 lines",
          "zh": "Bash 最多只能执行 5 行"
        },
        {
          "hu": "Elhagyható, ha van `set -e`",
          "en": "Unnecessary with `set -e`",
          "zh": "开启 `set -e` 就不需要"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig korlátozd mind a lépésszámot, mind a teljes futásidőt.",
        "en": "Always cap both iteration count and wall-clock duration.",
        "zh": "始终同时限制迭代次数与总耗时。"
      }
    }
  },
  {
    "id": "agent-mcp-server",
    "num": 47,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "MCP Stdio Bridge szkript Bash + `jq`-val",
      "en": "MCP Stdio JSON-RPC Bridge in Bash + `jq`",
      "zh": "用 Bash + `jq` 构建 MCP Stdio 桥接"
    },
    "summary": {
      "hu": "Olvass JSON-RPC kéréseket stdin-ről, futtass allowlistolt DevOps eszközt, és válaszolj tiszta stdout-on.",
      "en": "Read JSON-RPC requests on stdin, dispatch allowlisted DevOps tools, and reply cleanly on stdout.",
      "zh": "从 stdin 读取 JSON-RPC 请求，分发白名单 DevOps 工具并在 stdout 返回洁净响应。"
    },
    "agenticNote": {
      "hu": "Bármelyik meglévő UNIX/Makefile eszköz 20 sor Bash-sal szabványos MCP eszközzé tehető.",
      "en": "Wrap any existing UNIX or Makefile workflow as a standard MCP tool in 20 lines of Bash.",
      "zh": "20 行 Bash 即可将任意现有 UNIX 或 Makefile 流程封装为标准 MCP 工具。"
    },
    "code": "while IFS= read -r req; do\n  id=\"$(jq -r '.id' <<< \"$req\")\"\n  tool=\"$(jq -r '.params.name // \"\"' <<< \"$req\")\"\n  case \"$tool\" in\n    weather) res=\"$(./weather.sh -7 -2 \"\")\" ;;\n    *) res='{\"error\":\"denied\"}' ;;\n  esac\n  jq -cn --argjson id \"$id\" --argjson r \"$res\" '{jsonrpc:\"2.0\",id:$id,result:$r}'\ndone",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "transport",
            "v": "MCP stdio"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Soronként olvassa a JSON-RPC 2.0 üzeneteket.",
          "en": "Reads one JSON-RPC 2.0 request per line from stdin.",
          "zh": "从 stdin 逐行读取 JSON-RPC 2.0 请求。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "allowlist",
            "v": "weather"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Szigorú `case` allowlist védi az eszközhívást — nincs `eval`!",
          "en": "Strict `case` allowlist dispatches only approved tools — zero `eval`!",
          "zh": "严格 `case` 白名单分发已批准工具，零 `eval`！"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "stdout",
            "v": "JSON-RPC 2.0"
          }
        ],
        "out": [
          "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{\"status\":\"ok\",\"online\":2,\"warmest\":{\"n\":\"Park\",\"t\":-2}}}"
        ],
        "explain": {
          "hu": "Az eredmény tiszta, valid JSON-RPC válaszként tér vissza.",
          "en": "Returns a valid, compact JSON-RPC 2.0 response on stdout.",
          "zh": "在 stdout 输出合法紧凑的 JSON-RPC 2.0 响应。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik, ha egy MCP stdio szerver sima `echo \"debug\"` sort ír a stdout-ra?",
        "en": "What breaks if an MCP stdio server prints `echo \"debug\"` to stdout?",
        "zh": "如果 MCP stdio 服务器向 stdout 打印 `echo \"debug\"` 会发生什么？"
      },
      "opts": [
        {
          "hu": "Elrontja a JSON-RPC protokollt — a kliens parse-hibával lecsatlakozik",
          "en": "It corrupts the JSON-RPC framing and breaks the MCP client parser",
          "zh": "破坏 JSON-RPC 帧协议，导致 MCP 客户端解析失败"
        },
        {
          "hu": "Gyorsítja a választ",
          "en": "Speeds up responses",
          "zh": "加快响应"
        },
        {
          "hu": "Semmi, az MCP figyelmen kívül hagyja",
          "en": "Nothing, MCP ignores it",
          "zh": "没影响，MCP 会忽略"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden diagnosztikai logot kötelező `>&2` stderr-re irányítani!",
        "en": "Route 100% of debug logs to stderr (`>&2`).",
        "zh": "所有调试日志必须 100% 重定向到 stderr（`>&2`）。"
      }
    }
  },
  {
    "id": "agent-multi-budget",
    "num": 48,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Több-ágens párhuzamos futtatás és költségkeret",
      "en": "Multi-Agent Orchestration & Cost Budgets",
      "zh": "多智能体并发编排与预算控制"
    },
    "summary": {
      "hu": "Futtass párhuzamos linter/teszt/audit munkásokat `xargs -P`-vel, idő- és költségkeret mellett.",
      "en": "Fan out lint, test, and security workers concurrently with strict concurrency and budget caps.",
      "zh": "并发扇出 lint、测试与安全检查工作进程，并施加并发与预算上限。"
    },
    "agenticNote": {
      "hu": "A `budget.json` atomikus számlálója megállítja a fan-outot, ha elfogy a keret.",
      "en": "A locked budget file halts fan-out before sub-agents exceed token or compute quotas.",
      "zh": "带锁的预算文件可在子智能体超额前及时刹停扇出。"
    },
    "code": "workers=(\"lint:shellcheck *.sh\" \"test:bats tests/\" \"sec:grep -rn 'eval ' . || true\")\nprintf '%s\\n' \"${workers[@]}\" | xargs -P 3 -I{} bash -c '\n  name=\"${1%%:*}\"; cmd=\"${1#*:}\"\n  timeout 10 bash -c \"$cmd\" && echo \"$name=PASS\" || echo \"$name=FAIL\"\n' _ {}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "fanout",
            "v": "3 workers"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Három független ellenőrző ágens-feladat párhuzamosan.",
          "en": "Defines three independent verification workers.",
          "zh": "定义三个相互独立的验证工作任务。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "concurrency",
            "v": "-P 3"
          }
        ],
        "out": [
          "lint=PASS",
          "test=PASS",
          "sec=PASS"
        ],
        "explain": {
          "hu": "Mindegyik külön `timeout 10` korláttal fut és összegzi az eredményt.",
          "en": "Each worker runs under a 10s timeout and reports its pass/fail verdict.",
          "zh": "每个工作进程在 10 秒超时保护下运行并汇总结果。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes korlátozni a párhuzamos munkások számát (`-P 3`) több-ágens futtatásnál?",
        "en": "Why cap concurrency (`-P 3`) in multi-agent CLI fan-out?",
        "zh": "多智能体 CLI 并发扇出时为何要限制并发度（`-P 3`）？"
      },
      "opts": [
        {
          "hu": "Megelőzi az API rate-limit (429) hibákat és a CPU/RAM túlterhelést",
          "en": "Prevents API rate limits (HTTP 429) and host CPU/RAM exhaustion",
          "zh": "避免触发 API 限流（429）以及主机 CPU/内存过载"
        },
        {
          "hu": "Mert a Bash max 3 szálat ismer",
          "en": "Bash only allows 3 threads",
          "zh": "Bash 最多只允许 3 线程"
        },
        {
          "hu": "Csak 3 fájlt lehet olvasni",
          "en": "Only 3 files can be read",
          "zh": "只能读取 3 个文件"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A korlátozott párhuzamosság stabilabb és gyorsabb is rate-limitelt rendszereknél.",
        "en": "Bounded concurrency avoids thundering herds and 429 backoff storms.",
        "zh": "有界并发可避免惊群效应与 429 退避风暴。"
      }
    }
  },
  {
    "id": "agent-self-heal",
    "num": 49,
    "track": "agentic",
    "tier": "free",
    "title": {
      "hu": "Linter & Teszt-vezérelt önjavító ágens hurok",
      "en": "ShellCheck & Bats-in-the-Loop Self-Healing",
      "zh": "ShellCheck 与 Bats 驱动的自愈闭环"
    },
    "summary": {
      "hu": "Csatold vissza a `shellcheck -f json` és `bats` hibákat automatikus javító ciklusba.",
      "en": "Feed `shellcheck -f json` diagnostics and `bats` failures into a bounded self-healing loop.",
      "zh": "将 `shellcheck -f json` 诊断与 `bats` 失败回传至有界自愈循环。"
    },
    "agenticNote": {
      "hu": "A strukturált `-f json` kimenet pontos fájlt, sort és SC kódot ad a javító modellnek.",
      "en": "`shellcheck -f json` gives the repair agent exact file, line, column, and SC rule codes.",
      "zh": "`shellcheck -f json` 为修复智能体提供精确的文件、行号、列号与规则码。"
    },
    "code": "for try in 1 2 3; do\n  if diag=\"$(shellcheck -f json weather.sh)\" && bats tests/; then\n    echo \"healed on attempt $try\"; exit 0\n  fi\n  echo \"attempt $try failed -> sending ${#diag}B diagnostics\"\ndone\nexit 1",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "gate",
            "v": "shellcheck + bats"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak akkor zöld a kapu, ha a statikus elemző ÉS a tesztek is átmennek.",
          "en": "The gate passes only when BOTH static analysis and tests succeed.",
          "zh": "只有静态检查与单元测试同时通过，门禁才放行。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "status",
            "v": "healed"
          }
        ],
        "out": [
          "healed on attempt 1"
        ],
        "explain": {
          "hu": "Legfeljebb 3 javítási próbálkozás után emberi beavatkozást kér (exit 1).",
          "en": "Caps retries at 3 before escalating cleanly (exit 1).",
          "zh": "最多重试 3 次，仍失败则清晰上报退出（exit 1）。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `shellcheck -f json` az önjavító ágensnek a sima szövegnél?",
        "en": "Why is `shellcheck -f json` better than plain text for self-healing agents?",
        "zh": "为什么 `shellcheck -f json` 比纯文本更适合自愈智能体？"
      },
      "opts": [
        {
          "hu": "Gépileg pontos `file`, `line`, `code` és `fix` objektumokat ad",
          "en": "Provides exact structured `file`, `line`, `code`, and suggested `fix` objects",
          "zh": "提供精确结构化的 `file`、`line`、`code` 与修复建议"
        },
        {
          "hu": "Kihagyja a hibákat",
          "en": "Skips errors",
          "zh": "会跳过错误"
        },
        {
          "hu": "Automatikusan commitol",
          "en": "Auto-commits code",
          "zh": "自动提交代码"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A strukturált diagnosztika drasztikusan javítja az első körös javítási arányt.",
        "en": "Structured diagnostics dramatically improve first-pass patch accuracy.",
        "zh": "结构化诊断大幅提升首轮补丁准确率。"
      }
    }
  },
  {
    "id": "agent-rag-telemetry",
    "num": 50,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Helyi Vector RAG & Runbook telemetria CLI",
      "en": "[PRO] Local Vector RAG & Runbook Telemetry CLI",
      "zh": "[PRO] 本地向量 RAG 与运维手册遥测 CLI"
    },
    "summary": {
      "hu": "Indexelj runbookokat helyi SQLite/embedding pipeline-nal és mérd a találati késleltetést JSONL-ben.",
      "en": "Index ops runbooks via local embeddings + SQLite and emit JSONL latency telemetry.",
      "zh": "结合本地嵌入与 SQLite 索引运维手册，并输出 JSONL 延迟遥测。"
    },
    "agenticNote": {
      "hu": "Offline, adatvédelmi szempontból zárt runbook-keresés on-call SRE ágenseknek.",
      "en": "Air-gapped, privacy-safe runbook retrieval for on-call SRE agents.",
      "zh": "面向值班 SRE 智能体的离线隐私安全运维手册检索。"
    },
    "code": "t0=\"$(date +%s%3N)\"\nquery=\"${1:?query required}\"\nhits=\"$(sqlite3 -json runbooks.db \"SELECT title, cmd FROM docs WHERE body LIKE '%${query}%' LIMIT 3;\")\"\nt1=\"$(date +%s%3N)\"\njq -cn --arg q \"$query\" --argjson ms \"$((t1 - t0))\" --argjson hits \"${hits:-[]}\" \\\n  '{query:$q, latency_ms:$ms, hits:$hits}'",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "timer",
            "v": "ms precision"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ezredmásodperces időmérés a lekérdezés körül.",
          "en": "Captures millisecond wall-clock timing around retrieval.",
          "zh": "以毫秒精度计量检索耗时。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "sqlite3 -json",
            "v": "top 3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`sqlite3 -json` közvetlenül JSON tömböt ad vissza a `jq` számára.",
          "en": "`sqlite3 -json` emits native JSON rows directly for `jq`.",
          "zh": "`sqlite3 -json` 直接输出原生 JSON 供 `jq` 组装。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "telemetry",
            "v": "JSONL"
          }
        ],
        "out": [
          "{\"query\":\"oom\",\"latency_ms\":4,\"hits\":[{\"title\":\"OOM Triage\",\"cmd\":\"dmesg -T | grep -i oom\"}]}"
        ],
        "explain": {
          "hu": "A késleltetés és a találatok egyetlen telemetria rekordban jelennek meg.",
          "en": "Latency and top hits are emitted as one auditable telemetry record.",
          "zh": "延迟与命中结果合并为单条可审计遥测记录。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos `latency_ms` mérése minden RAG lekérdezésnél?",
        "en": "Why record `latency_ms` on every local RAG lookup?",
        "zh": "为什么每次本地 RAG 检索都应记录 `latency_ms`？"
      },
      "opts": [
        {
          "hu": "Így időben észlelhető az index-lassulás és beállítható az ágens SLA kerete",
          "en": "Detects index regressions early and enforces agent latency SLAs",
          "zh": "及早发现索引性能退化并守住智能体延迟 SLA"
        },
        {
          "hu": "Kötelező az SQLite szintaxishoz",
          "en": "Required by SQLite syntax",
          "zh": "SQLite 语法强制要求"
        },
        {
          "hu": "Tömöríti az adatbázist",
          "en": "Compresses the database",
          "zh": "压缩数据库"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mérés nélkül nincs megbízható teljesítmény-optimalizálás.",
        "en": "You cannot maintain agent responsiveness without telemetry.",
        "zh": "没有遥测数据就无法保障智能体响应 SLA。"
      }
    }
  },
  {
    "id": "agent-zero-trust-sandbox",
    "num": 51,
    "track": "agentic",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Trust homokozó (`unshare` / `firejail` / read-only)",
      "en": "[PRO] Zero-Trust Sandboxed CLI Execution",
      "zh": "[PRO] 零信任沙箱化 CLI 执行"
    },
    "summary": {
      "hu": "Futtass nem megbízható ágens-parancsokat hálózat nélkül, `ulimit` korláttal és csak-olvasható fájlrendszeren.",
      "en": "Execute untrusted agent commands with no network, strict `ulimit` caps, and read-only mounts.",
      "zh": "在无网络、严格 `ulimit` 与只读挂载沙箱中运行不可信智能体命令。"
    },
    "agenticNote": {
      "hu": "A prompt-injekció elleni végső védelmi vonal az operációs rendszer szintű izoláció.",
      "en": "OS-level isolation is the last line of defense against prompt injection in CLI agents.",
      "zh": "操作系统级隔离是抵御 CLI 智能体提示词注入的最后防线。"
    },
    "code": "(\n  ulimit -t 5 -v 262144\n  env -i PATH=\"/usr/bin:/bin\" \\\n    timeout 5 unshare --net --map-root-user \\\n    bash -c 'echo \"sandboxed uid=$(id -u) net=isolated\"'\n)",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "ulimit",
            "v": "CPU 5s / RAM 256MB"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `ulimit` subshellben korlátozza a CPU időt és virtuális memóriát.",
          "en": "`ulimit` caps CPU seconds and virtual memory inside the subshell.",
          "zh": "`ulimit` 在子 Shell 内硬限制 CPU 时间与虚拟内存。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "env -i",
            "v": "scrubbed secrets"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`env -i` kitöröl minden örökölt API kulcsot és titkot a környezetből!",
          "en": "`env -i` strips all inherited API keys and secrets from the environment!",
          "zh": "`env -i` 清除所有继承的 API 密钥与敏感环境变量！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "namespace",
            "v": "--net isolated"
          }
        ],
        "out": [
          "sandboxed uid=0 net=isolated"
        ],
        "explain": {
          "hu": "`unshare --net` üres hálózati névteret ad: nincs adat-kiszivárgás kifelé.",
          "en": "`unshare --net` isolates networking so zero exfiltration can occur.",
          "zh": "`unshare --net` 隔离网络命名空间，彻底阻断数据外泄。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit ér el az `env -i` a homokozott parancs előtt?",
        "en": "What does `env -i` accomplish before launching a sandboxed command?",
        "zh": "在启动沙箱命令前加 `env -i` 有何作用？"
      },
      "opts": [
        {
          "hu": "Üres környezettel indít, így a host API kulcsai és titkai nem szivárognak át",
          "en": "Starts with a clean environment so host API keys and secrets cannot leak",
          "zh": "以空白环境启动，防止宿主机 API 密钥和敏感变量泄露"
        },
        {
          "hu": "Telepíti a Python-t",
          "en": "Installs Python",
          "zh": "安装 Python"
        },
        {
          "hu": "Interaktív módba kapcsol",
          "en": "Enables interactive mode",
          "zh": "开启交互模式"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Az örökölt `AWS_SECRET_ACCESS_KEY` vagy `OPENAI_API_KEY` különben olvasható lenne a gyermekfolyamatban!",
        "en": "Inherited secrets like `AWS_SECRET_ACCESS_KEY` would otherwise be readable inside the child!",
        "zh": "否则子进程可直接读取继承的 `AWS_SECRET_ACCESS_KEY` 等密钥！"
      }
    }
  },
  {
    "id": "ext-perf-profiling",
    "num": 52,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Szkript profilozás (`PS4` + `EPOCHREALTIME`)",
      "en": "[PRO] Shell Profiling (`PS4` + `EPOCHREALTIME`)",
      "zh": "[PRO] 脚本性能剖析（`PS4` + `EPOCHREALTIME`）"
    },
    "summary": {
      "hu": "Mérd meg soronként a CI szkriptek szűk keresztmetszeteit mikroszekundumos `PS4` nyomkövetéssel.",
      "en": "Profile slow CI scripts line-by-line with microsecond `EPOCHREALTIME` trace timestamps.",
      "zh": "用微秒级 `EPOCHREALTIME` 跟踪慢 CI 脚本的逐行瓶颈。"
    },
    "agenticNote": {
      "hu": "Az optimalizáló ágens pontosan látja, melyik külső fork lassítja le a buildet.",
      "en": "Optimization agents pinpoint exact slow subshells or redundant forks in CI runs.",
      "zh": "优化智能体可精准定位拖慢构建的子 Shell 或冗余外部进程。"
    },
    "code": "PS4='+ ${EPOCHREALTIME} [${BASH_SOURCE}:${LINENO}] '\nset -x\nfor i in 1 2; do : \"fast builtin $i\"; done\nset +x",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "PS4",
            "v": "EPOCHREALTIME+LINE"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `PS4` minden `set -x` sor elé pontos időbélyeget és sorszámot tesz.",
          "en": "`PS4` prefixes every trace line with high-resolution time and line number.",
          "zh": "`PS4` 为每行跟踪输出加上高精度时间戳与行号。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "fork",
            "v": "0 subshells"
          }
        ],
        "out": [
          "+ 1734629901.102311 [profile.sh:3] : 'fast builtin 1'",
          "+ 1734629901.102349 [profile.sh:3] : 'fast builtin 2'"
        ],
        "explain": {
          "hu": "A beépített parancsok 38 mikroszekundum alatt lefutnak.",
          "en": "Builtins complete in ~38 microseconds with zero fork overhead.",
          "zh": "内建命令耗时仅 38 微秒，零进程派生开销。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik beépített Bash 5 változó ad mikroszekundumos időbélyeget külső `date` fork nélkül?",
        "en": "Which Bash 5 builtin variable gives microsecond timestamps without forking `date`?",
        "zh": "哪个 Bash 5 内建变量无需 fork `date` 即可获得微秒级时间戳？"
      },
      "opts": [
        {
          "hu": "`$EPOCHREALTIME`",
          "en": "`$EPOCHREALTIME`",
          "zh": "`$EPOCHREALTIME`"
        },
        {
          "hu": "`$RANDOM`",
          "en": "`$RANDOM`",
          "zh": "`$RANDOM`"
        },
        {
          "hu": "`$PWD`",
          "en": "`$PWD`",
          "zh": "`$PWD`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`$EPOCHREALTIME` nulla külső folyamatindítással mér időt.",
        "en": "`$EPOCHREALTIME` avoids spawning external `date` processes inside tight loops.",
        "zh": "`$EPOCHREALTIME` 避免在高频循环中反复启动 `date` 进程。"
      }
    }
  },
  {
    "id": "ext-blue-green",
    "num": 53,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Downtime Blue/Green átkapcsoló",
      "en": "[PRO] Zero-Downtime Blue/Green Switcher",
      "zh": "[PRO] 零停机蓝绿发布切换器"
    },
    "summary": {
      "hu": "Válts éles verziót egészség-ellenőrzéssel, atomikus symlink-cserével (`ln -sfn`) és azonnali rollback-kel.",
      "en": "Cut over releases with health probes, atomic symlink swaps (`ln -sfn`), and instant rollback.",
      "zh": "结合健康探针、原子软链切换（`ln -sfn`）与秒级回滚实现零停机发布。"
    },
    "agenticNote": {
      "hu": "Ha a canary probe hibázik, az ágens emberi beavatkozás nélkül visszabillenti az előző verziót.",
      "en": "If the post-switch probe fails, the deploy agent rolls back automatically in milliseconds.",
      "zh": "若切换后探针失败，发布智能体在毫秒级自动回滚至上一版本。"
    },
    "code": "target=\"/srv/releases/v2.4.0\"\ncurl -fsSL --max-time 3 \"http://127.0.0.1:8082/health\" >/dev/null\nln -sfn \"$target\" /srv/current.next\nmv -Tf /srv/current.next /srv/current\necho \"switched atomically to $target\"",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "probe",
            "v": "200 OK"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak egészséges célverzióra szabad átkapcsolni.",
          "en": "Never cut over until the candidate release passes its health check.",
          "zh": "候选版本未通过健康探针前绝不切流。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "symlink",
            "v": "staged"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ideiglenes symlinket hozunk létre az atomikus `mv -Tf` cseréhez.",
          "en": "Creates a staged symlink for atomic replacement.",
          "zh": "创建临时软链接以备原子替换。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "cutover",
            "v": "atomic"
          }
        ],
        "out": [
          "switched atomically to /srv/releases/v2.4.0"
        ],
        "explain": {
          "hu": "A `mv -Tf` egyetlen atomikus műveletben cseréli le a `/srv/current` linket.",
          "en": "`mv -Tf` swaps `/srv/current` atomically with zero downtime window.",
          "zh": "`mv -Tf` 以单次原子操作替换 `/srv/current`，实现零中断窗口。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `ln -sfn target tmp && mv -Tf tmp current`, mint a `rm current && ln -s`?",
        "en": "Why is `ln -sfn target tmp && mv -Tf tmp current` better than `rm current && ln -s`?",
        "zh": "为什么 `ln -sfn target tmp && mv -Tf tmp current` 优于 `rm current && ln -s`？"
      },
      "opts": [
        {
          "hu": "Nincs olyan pillanat, amikor a `current` symlink ne létezne (0% 404 ablak)",
          "en": "There is zero gap where `current` does not exist (no 404 race window)",
          "zh": "不存在 `current` 消失的空窗期（零 404 竞态）"
        },
        {
          "hu": "Kevesebb karakter",
          "en": "Fewer characters",
          "zh": "字符更少"
        },
        {
          "hu": "Automatikusan újraindítja a kernelt",
          "en": "Reboots the kernel",
          "zh": "自动重启内核"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`rm && ln` között az érkező kérések `ENOENT` hibát kapnának.",
        "en": "Between `rm` and `ln`, live requests would hit `ENOENT`.",
        "zh": "在 `rm` 与 `ln` 之间，线上请求会遭遇 `ENOENT`。"
      }
    }
  },
  {
    "id": "ext-capstone-auditor",
    "num": 54,
    "track": "extensions",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Capstone: Autonóm DevOps & CI Repo Auditor Ágens",
      "en": "[PRO] Capstone: Autonomous DevOps & CI Auditor Agent",
      "zh": "[PRO] 综合毕业实战：自主 DevOps 与 CI 仓库审计智能体"
    },
    "summary": {
      "hu": "Kombináld a `shellcheck`, `bats`, titok-szkenner és JSONL riportolás elemeit egyetlen autonóm auditor kapuvá.",
      "en": "Combine `shellcheck`, `bats`, secret scanning, and JSONL verdict reporting into one autonomous repo auditor.",
      "zh": "融合 `shellcheck`、`bats`、密钥扫描与 JSONL 裁决报告，打造自主仓库审计门禁。"
    },
    "agenticNote": {
      "hu": "Ez a végponti Pro kapu bármelyik GitHub Actions PR-ben és lokális MCP szerverben élesben futtatható.",
      "en": "Deploy this final Pro auditor directly as a PR check or MCP governance tool.",
      "zh": "该终极 Pro 审计器可直接作为 PR 门禁或 MCP 治理工具上线运行。"
    },
    "code": "#!/usr/bin/env bash\nset -euo pipefail\nlint_ok=true; test_ok=true; sec_ok=true\nshellcheck *.sh >/dev/null || lint_ok=false\nbats tests/ >/dev/null || test_ok=false\n! grep -rnE '(sk-live-|AKIA[0-9A-Z]{16})' . || sec_ok=false\njq -cn --argjson l \"$lint_ok\" --argjson t \"$test_ok\" --argjson s \"$sec_ok\" \\\n  '{lint:$l, tests:$t, secrets_clean:$s, verdict:($l and $t and $s)}'",
    "steps": [
      {
        "line": 3,
        "state": [
          {
            "k": "lint_ok",
            "v": "true"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Statikus elemzés minden `.sh` fájlon.",
          "en": "Static analysis across all shell scripts.",
          "zh": "对所有脚本执行静态检查。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "sec_ok",
            "v": "true"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Titok-szkenner kiszűri az éles API és AWS kulcsokat.",
          "en": "Secret scanner rejects leaked API or AWS credentials.",
          "zh": "密钥扫描器拦截泄露的 API 或 AWS 凭据。"
        }
      },
      {
        "line": 7,
        "state": [
          {
            "k": "verdict",
            "v": "true"
          }
        ],
        "out": [
          "{\"lint\":true,\"tests\":true,\"secrets_clean\":true,\"verdict\":true}"
        ],
        "explain": {
          "hu": "Gépileg feldolgozható végső audit-ítélet JSON formátumban.",
          "en": "Emits a single machine-verifiable JSON governance verdict.",
          "zh": "输出机器可验证的 JSON 治理裁决。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért gyűjti össze mindhárom ellenőrzés eredményét az auditor ahelyett, hogy az elsőnél megállna?",
        "en": "Why does the auditor collect all 3 check booleans before emitting the final verdict?",
        "zh": "为什么审计器收集全部 3 项结果后再输出最终裁决，而不是遇首错即停？"
      },
      "opts": [
        {
          "hu": "Hogy a fejlesztő vagy javító ágens egyetlen futásból minden hibát lásson",
          "en": "So developers and repair agents see all lint, test, and security issues in one pass",
          "zh": "让开发者与修复智能体在一轮运行中看到全部规范、测试与安全问题"
        },
        {
          "hu": "Mert a `jq` nem ismeri a `false` értéket",
          "en": "`jq` doesn't support `false`",
          "zh": "`jq` 不支持 `false`"
        },
        {
          "hu": "Hogy tovább tartson a CI",
          "en": "To make CI slower",
          "zh": "故意拉长 CI 时间"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A teljes diagnosztikai riport felére csökkenti az önjavító iterációk számát.",
        "en": "Complete diagnostic reports halve the number of self-healing iterations.",
        "zh": "完整的诊断报告可将自愈迭代次数减半。"
      }
    }
  }
];
window.ACADEMY_LESSONS = [...window.ACADEMY_LESSONS_PART1, ...window.ACADEMY_LESSONS_PART2];
