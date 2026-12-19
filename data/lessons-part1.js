window.ACADEMY_LESSONS_PART1 = [
  {
    "id": "shebang-strict",
    "num": 1,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Shebang és szigorú mód",
      "en": "Shebang & Strict Mode",
      "zh": "Shebang 与严格模式"
    },
    "summary": {
      "hu": "Indíts minden szkriptet `#!/usr/bin/env bash` és `set -euo pipefail` védelemmel.",
      "en": "Start every script with `#!/usr/bin/env bash` and `set -euo pipefail` fail-fast guards.",
      "zh": "用 `#!/usr/bin/env bash` 与 `set -euo pipefail` 为每个脚本开启快速失败保护。"
    },
    "agenticNote": {
      "hu": "Az ágensek által futtatott CLI szkriptekben a `set -euo pipefail` megakadályozza a csendes hibák továbbgyűrűzését.",
      "en": "In agent-invoked CLI scripts, `set -euo pipefail` stops silent mid-pipeline failures from corrupting downstream steps.",
      "zh": "在智能体调用的 CLI 脚本中，`set -euo pipefail` 可防止管道静默失败污染后续步骤。"
    },
    "code": "#!/usr/bin/env bash\nset -euo pipefail\necho \"Bash DevOps Academy ready\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "interp",
            "v": "/usr/bin/env bash"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A shebang a PATH-ból keresi meg a Bash binárist macOS-en és Linuxon egyaránt.",
          "en": "The portable shebang resolves `bash` via `PATH` across macOS and Linux.",
          "zh": "可移植的 shebang 通过 `PATH` 在 macOS 和 Linux 上定位 `bash`。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "flags",
            "v": "-e -u -o pipefail"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`-e`: hiba esetén kilép, `-u`: nem definiált változónál megáll, `pipefail`: csővezeték hibáját is elkapja.",
          "en": "`-e` exits on error, `-u` rejects unset vars, and `pipefail` catches failures inside pipes.",
          "zh": "`-e` 遇错退出，`-u` 禁止未定义变量，`pipefail` 捕获管道内任意阶段失败。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "exit",
            "v": "0"
          }
        ],
        "out": [
          "Bash DevOps Academy ready"
        ],
        "explain": {
          "hu": "Az `echo` kiírja a kimenetet a szabványos kimenetre (stdout), majd 0-val tér vissza.",
          "en": "`echo` writes to stdout and exits cleanly with status code 0.",
          "zh": "`echo` 输出到标准输出并以状态码 0 退出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit véd ki a `set -o pipefail` opció?",
        "en": "What does `set -o pipefail` prevent?",
        "zh": "`set -o pipefail` 能防止什么问题？"
      },
      "opts": [
        {
          "hu": "Egy pipe bal oldalán lévő parancs hibájának elrejtését",
          "en": "Masking a failing command earlier in a pipeline",
          "zh": "隐藏管道上游命令的失败状态"
        },
        {
          "hu": "A fájlok írását a lemezre",
          "en": "Writing files to disk",
          "zh": "向磁盘写入文件"
        },
        {
          "hu": "A környezeti változók olvasását",
          "en": "Reading environment variables",
          "zh": "读取环境变量"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`pipefail` nélkül a pipe kilépési kódja csak az utolsó parancsé lenne.",
        "en": "Without `pipefail`, a pipeline returns only the exit status of its last command.",
        "zh": "没有 `pipefail` 时，管道仅返回最后一个命令的退出码。"
      }
    }
  },
  {
    "id": "vars-quoting",
    "num": 2,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Változók és biztonságos idézőjelezés",
      "en": "Variables & Safe Quoting",
      "zh": "变量与安全引号引用"
    },
    "summary": {
      "hu": "Miért kötelező a `\"$var\"` kettős idézőjel a szóközök és globbing ellen.",
      "en": "Why double-quoting `\"$var\"` prevents word splitting and accidental globbing.",
      "zh": "为何双引号 `\"$var\"` 能防止分词和意外通配符展开。"
    },
    "agenticNote": {
      "hu": "A nem idézőjelezett változó a klasszikus shell-injekció forrása ágens által generált fájlneveknél.",
      "en": "Unquoted variables break on spaces and open glob/injection bugs on agent-generated paths.",
      "zh": "未加引号的变量会在含空格路径上出错，并在智能体生成文件名时引发注入风险。"
    },
    "code": "service=\"weather api\"\nreadonly ENV_NAME=\"prod\"\nprintf 'deploying %s to %s\\n' \"$service\" \"$ENV_NAME\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "service",
            "v": "\"weather api\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `=` körül nem lehet szóköz Bash értékadáskor.",
          "en": "No spaces are allowed around `=` in Bash assignments.",
          "zh": "Bash 赋值时 `=` 两侧不能有空格。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "ENV_NAME (ro)",
            "v": "\"prod\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `readonly` megakadályozza a véletlen felülírást.",
          "en": "`readonly` locks the variable against accidental mutation.",
          "zh": "`readonly` 锁定变量，防止后续被意外修改。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "args",
            "v": "2 quoted"
          }
        ],
        "out": [
          "deploying weather api to prod"
        ],
        "explain": {
          "hu": "A `\"$service\"` egyetlen argumentumként marad meg szóköz ellenére is.",
          "en": "Double quotes keep `\"$service\"` as a single argument despite its space.",
          "zh": "双引号使 `\"$service\"` 即使包含空格也保持为单个参数。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `printf '%s\\n' \"$x\"`, mint az `echo $x`?",
        "en": "Why is `printf '%s\\n' \"$x\"` safer than `echo $x`?",
        "zh": "为什么 `printf '%s\\n' \"$x\"` 比 `echo $x` 更安全？"
      },
      "opts": [
        {
          "hu": "Elkerüli a szóköz-szétdarabolást, globbingot és a `-n`/`-e` kapcsolók félreértelmezését",
          "en": "Avoids word splitting, globbing, and flag ambiguity like `-n` or `-e`",
          "zh": "避免分词、通配符展开以及 `-n`/`-e` 选项歧义"
        },
        {
          "hu": "Gyorsabban törli a memóriát",
          "en": "Deletes memory faster",
          "zh": "更快释放内存"
        },
        {
          "hu": "Csak számokkal működik",
          "en": "Only works on integers",
          "zh": "只支持整数"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `printf` minden POSIX shellben kiszámíthatóan kezeli a speciális karaktereket.",
        "en": "`printf` behaves consistently across POSIX shells and never treats data as flags.",
        "zh": "`printf` 在所有 POSIX Shell 中行为一致，不会把数据当成选项。"
      }
    }
  },
  {
    "id": "param-expansion",
    "num": 3,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Paraméter-kifejtés és alapértékek",
      "en": "Parameter Expansion & Defaults",
      "zh": "参数展开与默认值"
    },
    "summary": {
      "hu": "Kezeld az üres (`empty`) és hiányzó változókat `${VAR:-default}` és `${VAR:?err}` mintákkal.",
      "en": "Handle empty or unset variables cleanly with `${VAR:-default}` and `${VAR:?err}`.",
      "zh": "使用 `${VAR:-default}` 与 `${VAR:?err}` 优雅处理空值与未定义变量。"
    },
    "agenticNote": {
      "hu": "Konfiguráció és API kulcs ellenőrzésnél a `${API_KEY:?missing}` azonnal egyértelmű hibát ad az ágensnek.",
      "en": "Using `${API_KEY:?missing}` gives agents an immediate, actionable diagnostic instead of an empty HTTP header.",
      "zh": "使用 `${API_KEY:?missing}` 可让智能体立即获得明确报错，而不是发出空请求头。"
    },
    "code": "PORT=\"${APP_PORT:-8080}\"\nHOST=\"${APP_HOST:=127.0.0.1}\"\necho \"http://${HOST}:${PORT}\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "APP_PORT",
            "v": "unset"
          },
          {
            "k": "PORT",
            "v": "8080"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `:-` alapértéket ad, ha `APP_PORT` nincs beállítva vagy üres.",
          "en": "`:-` supplies `8080` when `APP_PORT` is unset or empty.",
          "zh": "当 `APP_PORT` 未设置或为空时，`:-` 提供默认值 `8080`。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "APP_HOST",
            "v": "127.0.0.1"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `:=` be is állítja a forrásváltozót, ha korábban üres volt.",
          "en": "`:=` both assigns and returns the fallback when empty.",
          "zh": "`:=` 在变量为空时同时赋值并返回默认值。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "url",
            "v": "http://127.0.0.1:8080"
          }
        ],
        "out": [
          "http://127.0.0.1:8080"
        ],
        "explain": {
          "hu": "Kapcsos zárójellel egyértelműek a változóhatárok a kettőspont mellett.",
          "en": "Braces clearly delimit variable names before punctuation.",
          "zh": "花括号清晰界定紧邻标点的变量边界。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `${TOKEN:?TOKEN required}` kifejezés, ha `TOKEN` üres?",
        "en": "What happens if `TOKEN` is empty in `${TOKEN:?TOKEN required}`?",
        "zh": "若 `TOKEN` 为空，`${TOKEN:?TOKEN required}` 会怎样？"
      },
      "opts": [
        {
          "hu": "Kiírja a hibaüzenetet stderr-re és hibakóddal kilép",
          "en": "Prints the error to stderr and exits non-zero",
          "zh": "将错误输出到 stderr 并以非零码退出"
        },
        {
          "hu": "Beállítja a TOKEN értékét 0-ra",
          "en": "Sets TOKEN to 0",
          "zh": "将 TOKEN 设为 0"
        },
        {
          "hu": "Csendben folytatja",
          "en": "Silently continues",
          "zh": "静默继续执行"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `:?` kötelező paraméter-ellenőrzésként működik.",
        "en": "`:?` enforces required parameters and aborts cleanly.",
        "zh": "`:?` 用于强制校验必填参数并立即中止。"
      }
    }
  },
  {
    "id": "exit-codes",
    "num": 4,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Kilépési kódok és `&&` / `||`",
      "en": "Exit Status & Short-Circuit Logic",
      "zh": "退出状态码与短路逻辑"
    },
    "summary": {
      "hu": "Minden parancs 0 (siker) vagy 1–255 (hiba) értékkel tér vissza (`$?`).",
      "en": "Every command returns 0 (success) or 1–255 (failure), inspectable via `$?`.",
      "zh": "每个命令返回 0（成功）或 1–255（失败），可通过 `$?` 读取。"
    },
    "agenticNote": {
      "hu": "A determinisztikus kilépési kód az ágens-visszacsatolás alapköve (zöld/piros kapu).",
      "en": "Deterministic exit codes are the binary green/red feedback signal for autonomous tool loops.",
      "zh": "确定性退出码是自主工具循环的核心成败信号。"
    },
    "code": "command -v jq >/dev/null && echo \"jq: ok\"\nfalse || echo \"recovered safely\"\necho \"last status=$?\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "jq",
            "v": "found (0)"
          }
        ],
        "out": [
          "jq: ok"
        ],
        "explain": {
          "hu": "`&&` csak akkor futtatja a jobb oldalt, ha a bal oldal 0-val tért vissza.",
          "en": "`&&` runs the right side only when the left command succeeds (exit 0).",
          "zh": "`&&` 仅在左侧退出码为 0 时执行右侧。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "false",
            "v": "exit 1"
          }
        ],
        "out": [
          "jq: ok",
          "recovered safely"
        ],
        "explain": {
          "hu": "A `||` hibakezelő ágként fut le, így `set -e` mellett sem szakítja meg a szkriptet.",
          "en": "`||` handles the non-zero status cleanly even under `set -e`.",
          "zh": "`||` 捕获非零状态并执行兜底分支，即使在 `set -e` 下也不会中止。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "$?",
            "v": "0"
          }
        ],
        "out": [
          "jq: ok",
          "recovered safely",
          "last status=0"
        ],
        "explain": {
          "hu": "A helyreállító `echo` sikeres volt, így `$?` újra 0.",
          "en": "Because the recovery `echo` succeeded, `$?` is now 0.",
          "zh": "由于兜底 `echo` 成功，`$?` 重置为 0。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik kilépési kód jelent sikert POSIX/Bash környezetben?",
        "en": "Which exit code signifies success in POSIX/Bash?",
        "zh": "POSIX/Bash 中哪个退出码表示成功？"
      },
      "opts": [
        {
          "hu": "0",
          "en": "0",
          "zh": "0"
        },
        {
          "hu": "1",
          "en": "1",
          "zh": "1"
        },
        {
          "hu": "200",
          "en": "200",
          "zh": "200"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "0 a siker, minden nem-nulla (1–255) hibát vagy speciális állapotot jelez.",
        "en": "0 means success; any non-zero code (1–255) signals an error.",
        "zh": "0 表示成功，任何非零值（1–255）均表示错误。"
      }
    }
  },
  {
    "id": "conditionals",
    "num": 5,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Feltételek: `[[ ... ]]` és aritmetika `(( ... ))`",
      "en": "Conditionals: `[[ ... ]]` & `(( ... ))`",
      "zh": "条件判断：`[[ ... ]]` 与算术 `(( ... ))`"
    },
    "summary": {
      "hu": "Használj `[[ ... ]]`-t szöveghez/fájlhoz és `(( ... ))`-t számok összehasonlításához.",
      "en": "Use `[[ ... ]]` for strings/files and `(( ... ))` for integer comparisons.",
      "zh": "字符串与文件判断用 `[[ ... ]]`，整数比较用 `(( ... ))`。"
    },
    "agenticNote": {
      "hu": "Különösen fontos a `-n` (nem üres) és `-z` (üres) teszt, hogy ne keverjük össze a hiányzó értéket a 0-val.",
      "en": "`-n` (non-empty) and `-z` (empty) keep missing telemetry strictly distinct from numeric `0`.",
      "zh": "`-n`（非空）与 `-z`（为空）可将缺失遥测与数值 `0` 严格区分。"
    },
    "code": "temp=\"0\"\nif [[ -n \"$temp\" ]] && (( temp <= 0 )); then\n  echo \"freezing reading: ${temp}C\"\nfi",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "temp",
            "v": "\"0\""
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `0` valódi mérés, nem üres sztring.",
          "en": "`\"0\"` is a real reading, not an empty string.",
          "zh": "`\"0\"` 是有效读数，而非空字符串。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "-n",
            "v": "true"
          },
          {
            "k": "temp<=0",
            "v": "true"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Előbb ellenőrizzük, hogy nem üres (`-n`), csak utána hasonlítjuk számszerűen (`(( ... ))`).",
          "en": "We verify non-empty (`-n`) first, then evaluate integer math inside `(( ... ))`.",
          "zh": "先验证非空（`-n`），再在 `(( ... ))` 中进行整数比较。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "branch",
            "v": "freezing"
          }
        ],
        "out": [
          "freezing reading: 0C"
        ],
        "explain": {
          "hu": "A 0 °C fagyásként jelenik meg, nem offline hibaként.",
          "en": "0°C is reported as freezing rather than mistaken for offline.",
          "zh": "0°C 被正确识别为冰点而非离线状态。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes `(( temp > -10 ))` üres `temp=\"\"` esetén?",
        "en": "Why is `(( temp > -10 ))` dangerous when `temp=\"\"`?",
        "zh": "当 `temp=\"\"` 时，直接写 `(( temp > -10 ))` 有何风险？"
      },
      "opts": [
        {
          "hu": "Aritmetikai kontextusban az üres változó 0-ként értékelődik ki!",
          "en": "In arithmetic context an empty variable silently evaluates as 0!",
          "zh": "算术上下文会把空变量静默当成 0！"
        },
        {
          "hu": "Automatikusan telepíti a jq-t",
          "en": "It installs jq automatically",
          "zh": "它会自动安装 jq"
        },
        {
          "hu": "Végtelen ciklust okoz",
          "en": "It causes an infinite loop",
          "zh": "它会导致死循环"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Ezért kell mindig `[[ -n \"$temp\" ]]` ellenőrzés a számítás előtt!",
        "en": "Always guard with `[[ -n \"$temp\" ]]` before arithmetic evaluation.",
        "zh": "因此算术比较前必须先用 `[[ -n \"$temp\" ]]` 校验非空。"
      }
    }
  },
  {
    "id": "case-pattern",
    "num": 6,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`case` elágazás és CLI kapcsolók",
      "en": "`case` Matching & CLI Flags",
      "zh": "`case` 分支与 CLI 标志解析"
    },
    "summary": {
      "hu": "Tiszta, gyors elágazás alparancsokhoz és glob mintákhoz.",
      "en": "Clean, readable dispatch for subcommands and glob patterns.",
      "zh": "清晰高效地分发子命令与通配符模式。"
    },
    "agenticNote": {
      "hu": "Az ágens CLI wrapper szkriptek alparancs-routere (`plan|apply|verify`) mindig `case`-re épül.",
      "en": "Agent CLI wrappers (`plan|apply|verify`) rely on `case` with a strict `*` fallback rejector.",
      "zh": "智能体 CLI 包装器的子命令路由（`plan|apply|verify`）均依赖带兜底拒绝的 `case`。"
    },
    "code": "cmd=\"${1:-status}\"\ncase \"$cmd\" in\n  build|test) echo \"running $cmd\" ;;\n  status) echo \"cluster healthy\" ;;\n  *) echo \"unknown: $cmd\" >&2; exit 2 ;;\nesac",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "cmd",
            "v": "status"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha nincs 1. argumentum, a `status` alapérték lép életbe.",
          "en": "Defaults to `status` if no `$1` argument is supplied.",
          "zh": "若未传入 `$1`，默认设为 `status`。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "match",
            "v": "status)"
          }
        ],
        "out": [
          "cluster healthy"
        ],
        "explain": {
          "hu": "A `status)` ág illeszkedik és kiírja az állapotot.",
          "en": "The `status)` arm matches and prints health.",
          "zh": "命中 `status)` 分支并输出健康状态。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "fallback",
            "v": "exit 2"
          }
        ],
        "out": [
          "cluster healthy"
        ],
        "explain": {
          "hu": "Ismeretlen alparancsnál stderr-re írunk (`>&2`) és 2-es kóddal lépünk ki.",
          "en": "Unknown subcommands write to stderr (`>&2`) and exit 2.",
          "zh": "未知子命令向 stderr 报错（`>&2`）并以状态码 2 退出。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hová érdemes írni a CLI hibaüzeneteket?",
        "en": "Where should CLI error messages be written?",
        "zh": "CLI 错误信息应输出到哪里？"
      },
      "opts": [
        {
          "hu": "stderr-re (`>&2`), hogy a stdout tiszta JSON/adat maradjon",
          "en": "To stderr (`>&2`) so stdout stays clean machine-readable data",
          "zh": "输出到 stderr（`>&2`），保持 stdout 为纯净机器可读数据"
        },
        {
          "hu": "/dev/null-ba",
          "en": "To /dev/null",
          "zh": "输出到 /dev/null"
        },
        {
          "hu": "A ~/.bashrc végére",
          "en": "Appended to ~/.bashrc",
          "zh": "追加到 ~/.bashrc"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A tiszta stdout nélkülözhetetlen a pipe-okhoz és az MCP/JSON kimenetekhez.",
        "en": "Clean stdout is essential for pipes and JSON/MCP parsers.",
        "zh": "保持 stdout 干净是管道与 JSON/MCP 解析的前提。"
      }
    }
  },
  {
    "id": "loops-iter",
    "num": 7,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Ciklusok: `for`, `while read -r`",
      "en": "Loops: `for` & `while IFS= read -r`",
      "zh": "循环：`for` 与 `while IFS= read -r`"
    },
    "summary": {
      "hu": "Soronkénti biztonságos feldolgozás `IFS= read -r` idiomával.",
      "en": "Process lines safely with the canonical `while IFS= read -r line` idiom.",
      "zh": "使用标准的 `while IFS= read -r line` 安全逐行读取。"
    },
    "agenticNote": {
      "hu": "Logfájlok és ágens-eseménystreamek feldolgozásánál a `-r` megőrzi a JSON backslash-eket.",
      "en": "The `-r` flag preserves backslashes in JSONL agent event streams.",
      "zh": "`-r` 标志可保留 JSONL 智能体事件流中的反斜杠。"
    },
    "code": "for env in dev staging prod; do\n  echo \"checking $env\"\ndone\nwhile IFS= read -r host; do\n  echo \"ping $host\"\ndone <<< $'api-1\\napi-2'",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "env",
            "v": "dev..prod"
          }
        ],
        "out": [
          "checking dev",
          "checking staging",
          "checking prod"
        ],
        "explain": {
          "hu": "A `for` végigmegy a környezetlistán.",
          "en": "`for` iterates cleanly over each environment name.",
          "zh": "`for` 依次遍历每个环境名。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "IFS",
            "v": "empty"
          },
          {
            "k": "-r",
            "v": "raw"
          }
        ],
        "out": [
          "ping api-1",
          "ping api-2"
        ],
        "explain": {
          "hu": "`IFS=` megőrzi a sorvégi/sor eleji szóközöket, `-r` tiltja az escape értelmezést.",
          "en": "`IFS=` preserves whitespace and `-r` disables backslash escapes.",
          "zh": "`IFS=` 保留首尾空白，`-r` 禁用反斜杠转义。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "herestring",
            "v": "<<<"
          }
        ],
        "out": [
          "ping api-1",
          "ping api-2"
        ],
        "explain": {
          "hu": "A `<<<` here-string subshell nélkül adja át a bemenetet a `while` ciklusnak.",
          "en": "A here-string (`<<<`) feeds the loop without creating a subshell.",
          "zh": "here-string（`<<<`）无需创建子 Shell 即可向循环喂入数据。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `while IFS= read -r line`-t használni `for line in $(cat file)` helyett?",
        "en": "Why prefer `while IFS= read -r line` over `for line in $(cat file)`?",
        "zh": "为什么推荐 `while IFS= read -r line` 而非 `for line in $(cat file)`？"
      },
      "opts": [
        {
          "hu": "Nem darabolja szét a szóközöket tartalmazó sorokat és nem futtat globbingot",
          "en": "It does not split lines on spaces or trigger filename globbing",
          "zh": "不会按空格拆行，也不会触发文件名通配符展开"
        },
        {
          "hu": "Csak gyökér jogosultsággal működik",
          "en": "Requires root privileges",
          "zh": "需要 root 权限"
        },
        {
          "hu": "Tömöríti a fájlt",
          "en": "Compresses the file",
          "zh": "会自动压缩文件"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `$(cat file)` minden szóköz és `*` karakter mentén széttörné a sorokat.",
        "en": "`$(cat file)` breaks on spaces and expands wildcards like `*`.",
        "zh": "`$(cat file)` 会按空白拆词并展开 `*` 通配符。"
      }
    }
  },
  {
    "id": "arrays-assoc",
    "num": 8,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Tömbök és asszociatív szótárak",
      "en": "Indexed & Associative Arrays",
      "zh": "索引数组与关联数组"
    },
    "summary": {
      "hu": "Tárolj argumentumokat biztonságosan `arr=(...)` tömbben és kulcs-érték párokat `declare -A`-val.",
      "en": "Store CLI flags safely in `arr=(...)` arrays and key-value maps in `declare -A`.",
      "zh": "用 `arr=(...)` 安全存放命令参数，用 `declare -A` 存储键值映射。"
    },
    "agenticNote": {
      "hu": "Dinamikus `curl` vagy `docker` parancsok összerakásánál a Bash tömb (`\"${args[@]}\"`) kiküszöböli az `eval`-t.",
      "en": "Building dynamic `curl` or `docker` invocations with `\"${args[@]}\"` eliminates dangerous `eval`.",
      "zh": "用数组 `\"${args[@]}\"` 构造动态 `curl`/`docker` 参数，彻底告别危险的 `eval`。"
    },
    "code": "args=(-fsSL --max-time 5)\ndeclare -A temps=([hill]=-7 [park]=-2 [lake]=\"\")\nfor k in hill park lake; do\n  echo \"$k=${temps[$k]:-empty}\"\ndone",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "args",
            "v": "3 items"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A tömbelemek pontosan megőrzik a határukat `\"${args[@]}\"` kibontáskor.",
          "en": "Array elements keep exact argument boundaries when expanded as `\"${args[@]}\"`.",
          "zh": "按 `\"${args[@]}\"` 展开时，数组元素精确保留参数边界。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "temps[lake]",
            "v": "empty"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `lake` szenzor üres sztring (`empty`), nem `0`.",
          "en": "`lake` is stored as empty string, distinct from numeric 0.",
          "zh": "`lake` 存储为空字符串，与数字 0 区分。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "output",
            "v": "3 stations"
          }
        ],
        "out": [
          "hill=-7",
          "park=-2",
          "lake=empty"
        ],
        "explain": {
          "hu": "A `:-empty` láthatóvá teszi az offline szenzort a riportban.",
          "en": "`:-empty` displays offline sensors explicitly.",
          "zh": "`:-empty` 显式标出离线站点。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Hogyan bontasz ki egy Bash tömböt úgy, hogy minden elem külön, idézőjelezett argumentum maradjon?",
        "en": "How do you expand a Bash array preserving each element as a separate argument?",
        "zh": "如何展开 Bash 数组以保持每个元素为独立参数？"
      },
      "opts": [
        {
          "hu": "`\"${args[@]}\"`",
          "en": "`\"${args[@]}\"`",
          "zh": "`\"${args[@]}\"`"
        },
        {
          "hu": "`$args`",
          "en": "`$args`",
          "zh": "`$args`"
        },
        {
          "hu": "`\"${args[*]}\"`",
          "en": "`\"${args[*]}\"`",
          "zh": "`\"${args[*]}\"`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`\"${args[@]}\"` minden elemet külön szóként tart meg, míg `[*]` egyetlen sztringgé fűzi össze őket.",
        "en": "`\"${args[@]}\"` keeps elements distinct, whereas `[*]` joins them into one string.",
        "zh": "`\"${args[@]}\"` 保留各元素独立性，而 `[*]` 会拼成单个字符串。"
      }
    }
  },
  {
    "id": "functions-local",
    "num": 9,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "Függvények és `local` hatókör",
      "en": "Functions & `local` Scope",
      "zh": "函数与 `local` 局部作用域"
    },
    "summary": {
      "hu": "Kerüld el a globális változószennyezést `local` deklarációkkal.",
      "en": "Prevent global variable leaks using `local` inside functions.",
      "zh": "在函数内使用 `local` 防止污染全局命名空间。"
    },
    "agenticNote": {
      "hu": "A tiszta függvények tesztelhetőek `bats`-szal és újrahasznosíthatóak ágens-eszközként.",
      "en": "Pure functions with `local` variables are cleanly unit-testable with Bats and reusable by agents.",
      "zh": "带 `local` 变量的纯函数便于用 Bats 单元测试，也方便智能体复用。"
    },
    "code": "greet_node() {\n  local name=\"${1:?name required}\"\n  local region=\"${2:-eu-central}\"\n  printf '[%s] %s ready\\n' \"$region\" \"$name\"\n}\ngreet_node \"worker-01\" \"budapest\"",
    "steps": [
      {
        "line": 1,
        "state": [
          {
            "k": "local name",
            "v": "worker-01"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `local` csak a függvényen belül él, és `:?` kikényszeríti az 1. argumentumot.",
          "en": "`local` scopes `name` to the function and `:?` enforces the first argument.",
          "zh": "`local` 限定作用域，`?` 强制校验首个参数。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "local region",
            "v": "budapest"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A második paraméter opcionális alapértékkel rendelkezik.",
          "en": "The second parameter falls back to `eu-central` if omitted.",
          "zh": "第二个参数省略时回退为 `eu-central`。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "exit",
            "v": "0"
          }
        ],
        "out": [
          "[budapest] worker-01 ready"
        ],
        "explain": {
          "hu": "A függvény meghívása nem hagy hátra globális `name` változót.",
          "en": "Calling the function leaves no global `name` variable behind.",
          "zh": "函数调用结束后不会残留全局 `name` 变量。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi történik `local` nélkül egy Bash függvényben definiált változóval?",
        "en": "What happens to a variable assigned inside a Bash function without `local`?",
        "zh": "在 Bash 函数中不加 `local` 赋值的变量会怎样？"
      },
      "opts": [
        {
          "hu": "Globálissá válik és felülírhatja a hívó változóit",
          "en": "It becomes global and can clobber caller variables",
          "zh": "成为全局变量，可能覆盖调用方变量"
        },
        {
          "hu": "Fordítási hibát ad",
          "en": "Causes a compile error",
          "zh": "导致编译错误"
        },
        {
          "hu": "Csak szám lehet",
          "en": "Can only store numbers",
          "zh": "只能存数字"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Bashban minden változó alapból globális, hacsak nem `local`.",
        "en": "Variables in Bash are global by default unless marked `local`.",
        "zh": "Bash 变量默认全局，必须显式声明 `local`。"
      }
    }
  },
  {
    "id": "traps-cleanup",
    "num": 10,
    "track": "foundations",
    "tier": "free",
    "title": {
      "hu": "`trap` és automatikus takarítás",
      "en": "`trap` & Guaranteed Cleanup",
      "zh": "`trap` 与确定性资源清理"
    },
    "summary": {
      "hu": "Töröld automatikusan az ideiglenes fájlokat `mktemp` és `trap cleanup EXIT` segítségével.",
      "en": "Guarantee temp directory removal with `mktemp -d` and `trap cleanup EXIT`.",
      "zh": "通过 `mktemp -d` 与 `trap cleanup EXIT` 确保临时目录必被清理。"
    },
    "agenticNote": {
      "hu": "Ágens-feladatok megszakítása (`SIGINT`/`SIGTERM`) esetén sem maradnak hátra kulcsok vagy lockfájlok.",
      "en": "Even when an agent aborts via `SIGINT`/`SIGTERM`, `trap EXIT` scrubs temp secrets and lockfiles.",
      "zh": "即使智能体被 `SIGINT`/`SIGTERM` 中断，`trap EXIT` 也会清理临时密钥与锁文件。"
    },
    "code": "tmp_dir=\"$(mktemp -d)\"\ncleanup() { rm -rf \"$tmp_dir\"; echo \"cleaned $tmp_dir\"; }\ntrap cleanup EXIT\ntouch \"$tmp_dir/report.json\"\necho \"work done\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "tmp_dir",
            "v": "/tmp/tmp.X9k2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`mktemp -d` biztonságos, egyedi könyvtárat hoz létre 0700 jogosultsággal.",
          "en": "`mktemp -d` creates a private 0700 temporary directory.",
          "zh": "`mktemp -d` 创建仅当前用户可读写的 0700 临时目录。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "trap",
            "v": "EXIT -> cleanup"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Az `EXIT` trap sikeres és hibás kilépéskor is garantáltan lefut.",
          "en": "The `EXIT` trap runs on both normal exit and errors.",
          "zh": "`EXIT` 陷阱在正常结束和异常退出时都会执行。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "cleaned",
            "v": "true"
          }
        ],
        "out": [
          "work done",
          "cleaned /tmp/tmp.X9k2"
        ],
        "explain": {
          "hu": "A szkript végén a `cleanup` automatikusan törli az ideiglenes mappát.",
          "en": "On exit, `cleanup` automatically removes the temp workspace.",
          "zh": "脚本结束时 `cleanup` 自动删除临时目录。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért használunk `mktemp -d`-t egy fix `/tmp/myapp` helyett?",
        "en": "Why use `mktemp -d` instead of hardcoded `/tmp/myapp`?",
        "zh": "为什么用 `mktemp -d` 而不是写死 `/tmp/myapp`？"
      },
      "opts": [
        {
          "hu": "Megelőzi a symlink-támadásokat és a párhuzamos futások ütközését",
          "en": "Prevents symlink attacks and collisions between concurrent runs",
          "zh": "防止符号链接攻击以及并发运行时的路径冲突"
        },
        {
          "hu": "Kisebb lesz a szkript mérete",
          "en": "Makes the script shorter",
          "zh": "缩短脚本长度"
        },
        {
          "hu": "Automatikusan feltölti GitHubra",
          "en": "Uploads to GitHub automatically",
          "zh": "自动上传到 GitHub"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Párhuzamos CI/ágens munkák ütköznének egy fix `/tmp` útvonalon.",
        "en": "Concurrent CI or agent runs would clobber a fixed `/tmp` path.",
        "zh": "并发 CI 或智能体任务在固定 `/tmp` 路径上会互相覆盖。"
      }
    }
  },
  {
    "id": "redirection-fds",
    "num": 11,
    "track": "pipelines",
    "tier": "free",
    "title": {
      "hu": "Átirányítás és fájlleírók (0/1/2)",
      "en": "Redirection & File Descriptors (0/1/2)",
      "zh": "重定向与文件描述符（0/1/2）"
    },
    "summary": {
      "hu": "Válaszd szét az adatot (FD 1 stdout) a diagnosztikától (FD 2 stderr).",
      "en": "Separate structured data (FD 1 stdout) from diagnostics (FD 2 stderr).",
      "zh": "将结构化数据（FD 1 stdout）与诊断日志（FD 2 stderr）彻底分离。"
    },
    "agenticNote": {
      "hu": "Az MCP stdio szerverek kizárólag JSON-RPC-t várnak stdout-on — minden logot `>&2`-re kell küldeni.",
      "en": "MCP stdio servers reserve stdout strictly for JSON-RPC — every log line must go to `>&2`.",
      "zh": "MCP stdio 服务器仅允许 stdout 输出 JSON-RPC，所有日志必须发往 `>&2`。"
    },
    "code": "log() { printf '[INFO] %s\\n' \"$*\" >&2; }\nlog \"starting export\"\nprintf '{\"ok\":true}\\n'",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "fd2",
            "v": "stderr"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`>&2` a kettes fájlleíróra irányítja a logot.",
          "en": "`>&2` routes log lines to file descriptor 2 (stderr).",
          "zh": "`>&2` 将日志定向至文件描述符 2（stderr）。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "stderr",
            "v": "[INFO] starting export"
          }
        ],
        "out": [
          "[stderr] [INFO] starting export"
        ],
        "explain": {
          "hu": "A log a stderr-re megy, nem zavarja a pipe-ot.",
          "en": "Logs go to stderr without polluting the data stream.",
          "zh": "日志进入 stderr，不污染数据流。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "stdout",
            "v": "{\"ok\":true}"
          }
        ],
        "out": [
          "[stderr] [INFO] starting export",
          "{\"ok\":true}"
        ],
        "explain": {
          "hu": "A stdout tiszta, érvényes JSON marad.",
          "en": "stdout remains pure, valid JSON.",
          "zh": "stdout 保持纯净合法的 JSON。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelent a `cmd >out.log 2>&1` sorrend?",
        "en": "What does `cmd >out.log 2>&1` do?",
        "zh": "`cmd >out.log 2>&1` 的含义是什么？"
      },
      "opts": [
        {
          "hu": "Előbb a stdout-ot irányítja a fájlba, majd a stderr-t is ugyanoda köti",
          "en": "Redirects stdout to `out.log`, then sends stderr to the same file",
          "zh": "先将 stdout 重定向到 `out.log`，再将 stderr 合并到同一文件"
        },
        {
          "hu": "Törli az `out.log` fájlt",
          "en": "Deletes `out.log`",
          "zh": "删除 `out.log`"
        },
        {
          "hu": "Csak a stderr-t menti",
          "en": "Saves only stderr",
          "zh": "只保存 stderr"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A sorrend számít: `2>&1 >out.log` fordítva nem a fájlba küldené a stderr-t.",
        "en": "Order matters: `2>&1` copies wherever FD 1 currently points.",
        "zh": "顺序很关键：`2>&1` 会指向 FD 1 当前的目标。"
      }
    }
  },
  {
    "id": "pipes-tee",
    "num": 12,
    "track": "pipelines",
    "tier": "free",
    "title": {
      "hu": "Csővezetékek és `tee` naplózás",
      "en": "Pipelines & `tee` Branching",
      "zh": "管道与 `tee` 分流日志"
    },
    "summary": {
      "hu": "Fűzz össze kis UNIX eszközöket és rögzíts audit-naplót `tee`-vel megszakítás nélkül.",
      "en": "Compose small UNIX tools while recording an audit trail with `tee`.",
      "zh": "组合小型 UNIX 工具，并用 `tee` 无侵入记录审计日志。"
    },
    "agenticNote": {
      "hu": "CI és ágens futtatásnál a `tee` egyszerre streameli a kimenetet és menti az ellenőrizhető artifactot.",
      "en": "In CI and agent runs, `tee` streams live output while saving an auditable artifact.",
      "zh": "在 CI 与智能体运行中，`tee` 边流式输出边落盘可审计产物。"
    },
    "code": "printf 'ok\\nerr: timeout\\nok\\n' \\\n  | tee /tmp/run.log \\\n  | grep -c '^err:'",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "stream",
            "v": "3 lines"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `printf` három soros eseményfolyamot generál.",
          "en": "`printf` emits a 3-line event stream.",
          "zh": "`printf` 生成三行事件流。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "tee",
            "v": "/tmp/run.log"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `tee` lemezre másolja a folyamot és tovább is engedi stdout-on.",
          "en": "`tee` saves a copy to disk while forwarding stdout.",
          "zh": "`tee` 一边写入文件一边继续传给下游。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "err_count",
            "v": "1"
          }
        ],
        "out": [
          "1"
        ],
        "explain": {
          "hu": "A `grep -c` megszámolja az `err:` kezdetű sorokat.",
          "en": "`grep -c` counts lines matching `^err:`.",
          "zh": "`grep -c` 统计匹配 `^err:` 的行数。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit csinál a `tee -a audit.log`?",
        "en": "What does `tee -a audit.log` do?",
        "zh": "`tee -a audit.log` 的作用是什么？"
      },
      "opts": [
        {
          "hu": "Hozzáfűzi (append) a folyamot a fájlhoz felülírás nélkül, és továbbadja stdout-ra",
          "en": "Appends to `audit.log` without truncating and passes data to stdout",
          "zh": "以追加方式写入 `audit.log` 并同时透传到 stdout"
        },
        {
          "hu": "Titkosítja a fájlt",
          "en": "Encrypts the file",
          "zh": "加密文件"
        },
        {
          "hu": "Leállítja a pipe-ot",
          "en": "Stops the pipeline",
          "zh": "终止管道"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `-a` kapcsoló megőrzi a korábbi bejegyzéseket az audit naplóban.",
        "en": "`-a` appends so previous audit entries are preserved.",
        "zh": "`-a` 参数确保不覆盖历史审计记录。"
      }
    }
  },
  {
    "id": "grep-ripgrep",
    "num": 13,
    "track": "pipelines",
    "tier": "free",
    "title": {
      "hu": "`grep` és regex keresés",
      "en": "`grep` & Extended Regex Search",
      "zh": "`grep` 与扩展正则搜索"
    },
    "summary": {
      "hu": "Szűrj logokat gyorsan `-E`, `-n`, `-v` és `-q` kapcsolókkal.",
      "en": "Filter logs fast with `-E`, `-n`, `-v`, and silent `-q` checks.",
      "zh": "使用 `-E`、`-n`、`-v` 与静默 `-q` 高效筛选日志。"
    },
    "agenticNote": {
      "hu": "A `grep -q` ideális feltételes kapu: kimenet nélkül, pusztán kilépési kóddal válaszol.",
      "en": "`grep -q` is the ideal boolean gate for `if` conditions without printing noisy matches.",
      "zh": "`grep -q` 仅通过退出码返回匹配结果，非常适合用作 `if` 守卫。"
    },
    "code": "logs=$'200 GET /health\\n502 POST /infer\\n200 GET /metrics'\nif grep -qE '^5[0-9]{2} ' <<< \"$logs\"; then\n  grep -nE '^5[0-9]{2} ' <<< \"$logs\"\nfi",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "logs",
            "v": "3 entries"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Három HTTP logsort teszünk a memóriába.",
          "en": "Stores 3 HTTP log entries in memory.",
          "zh": "在内存中存入 3 条 HTTP 日志。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "match_5xx",
            "v": "true (exit 0)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`grep -qE` csendesen ellenőrzi, van-e 5xx hiba.",
          "en": "`grep -qE` silently tests whether any 5xx error exists.",
          "zh": "`grep -qE` 静默检测是否存在 5xx 错误。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "line",
            "v": "2"
          }
        ],
        "out": [
          "2:502 POST /infer"
        ],
        "explain": {
          "hu": "A `-n` kapcsoló kiírja a pontos sorszámot is.",
          "en": "`-n` prefixes the matching line number.",
          "zh": "`-n` 输出精确行号。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Melyik `grep` kapcsoló invertálja a találatot (azaz kiszűri a mintát)?",
        "en": "Which `grep` flag inverts matches (excludes matching lines)?",
        "zh": "哪个 `grep` 选项用于反向匹配（排除匹配行）？"
      },
      "opts": [
        {
          "hu": "`-v`",
          "en": "`-v`",
          "zh": "`-v`"
        },
        {
          "hu": "`-c`",
          "en": "`-c`",
          "zh": "`-c`"
        },
        {
          "hu": "`-l`",
          "en": "`-l`",
          "zh": "`-l`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`grep -v` azokat a sorokat adja vissza, amelyek NEM illeszkednek.",
        "en": "`grep -v` returns lines that do NOT match the pattern.",
        "zh": "`grep -v` 返回不匹配该模式的所有行。"
      }
    }
  },
  {
    "id": "awk-columns",
    "num": 14,
    "track": "pipelines",
    "tier": "free",
    "title": {
      "hu": "`awk` oszlopos adatfeldolgozás",
      "en": "`awk` Columnar Data Processing",
      "zh": "`awk` 列式数据处理"
    },
    "summary": {
      "hu": "Számolj összegeket, átlagokat és szűrj mezőket egyetlen gyors `awk` menetben.",
      "en": "Aggregate sums, averages, and filtered fields in a single fast `awk` pass.",
      "zh": "用单趟高速 `awk` 完成求和、均值和字段筛选。"
    },
    "agenticNote": {
      "hu": "Mielőtt egy nagy CSV/log fájlt LLM kontextusba töltenél, redukáld `awk`-kal a token-költséget.",
      "en": "Pre-aggregate bulky logs with `awk` before sending summaries into an LLM context window.",
      "zh": "将庞大日志送入 LLM 上下文之前，先用 `awk` 预聚合以节省 Token。"
    },
    "code": "printf 'hill -7\\npark -2\\nlake NA\\n' | awk '\n  $2 != \"NA\" { sum += $2; n++ }\n  END { if (n > 0) printf \"avg=%.1f n=%d\\n\", sum/n, n }\n'",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "rows",
            "v": "3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `lake` állomás hiányzó értéke `NA`.",
          "en": "`lake` reports `NA` as an offline marker.",
          "zh": "`lake` 以 `NA` 标记离线。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "sum",
            "v": "-9"
          },
          {
            "k": "n",
            "v": "2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Csak a nem-`NA` sorokat adjuk hozzá az összeghez és számlálóhoz.",
          "en": "Only non-`NA` rows are accumulated into `sum` and `n`.",
          "zh": "仅累加非 `NA` 行的数值与计数。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "avg",
            "v": "-4.5"
          }
        ],
        "out": [
          "avg=-4.5 n=2"
        ],
        "explain": {
          "hu": "Az `END` blokk a 0-val való osztást is kivédi (`n > 0`).",
          "en": "The `END` block guards against division by zero (`n > 0`).",
          "zh": "`END` 块通过 `n > 0` 防止除以零。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit jelöl `$0` és `$2` az `awk` programban?",
        "en": "What do `$0` and `$2` represent in `awk`?",
        "zh": "在 `awk` 中 `$0` 和 `$2` 分别代表什么？"
      },
      "opts": [
        {
          "hu": "`$0` a teljes sor, `$2` a második mező",
          "en": "`$0` is the entire record, `$2` is the second field",
          "zh": "`$0` 是整行记录，`$2` 是第二个字段"
        },
        {
          "hu": "`$0` a szkript neve, `$2` a kilépési kód",
          "en": "`$0` is script name, `$2` is exit code",
          "zh": "`$0` 是脚本名，`$2` 是退出码"
        },
        {
          "hu": "Mindkettő konstans 0",
          "en": "Both are constant 0",
          "zh": "两者都是常量 0"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`awk` automatikusan mezőkre bontja a sorokat (`-F` adja meg a határolót).",
        "en": "`awk` splits each input line into fields `$1..$NF` (set delimiter via `-F`).",
        "zh": "`awk` 自动将每行切分为 `$1..$NF`（可用 `-F` 指定分隔符）。"
      }
    }
  },
  {
    "id": "sed-stream",
    "num": 15,
    "track": "pipelines",
    "tier": "free",
    "title": {
      "hu": "`sed` folyam-szerkesztés",
      "en": "`sed` Stream Editing",
      "zh": "`sed` 流式文本编辑"
    },
    "summary": {
      "hu": "Cserélj mintákat egyedi elválasztóval (`s|old|new|g`) URL-eknél és konfigurációknál.",
      "en": "Substitute patterns cleanly with alternate delimiters (`s|old|new|g`) for paths and URLs.",
      "zh": "用自定义分隔符（`s|old|new|g`）优雅替换路径与 URL。"
    },
    "agenticNote": {
      "hu": "Konténer entrypoint szkriptek sablonosításhoz és titkok maszkolásához használják a `sed`-et.",
      "en": "Container entrypoints and log redactors use `sed` to scrub bearer tokens before telemetry export.",
      "zh": "容器入口脚本与日志脱敏器常用 `sed` 在上报前抹除令牌。"
    },
    "code": "line=\"Authorization: Bearer sk-live-9988\"\nprintf '%s\\n' \"$line\" | sed -E 's|(Bearer )[A-Za-z0-9-]+|\\1[REDACTED]|g'",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "line",
            "v": "Bearer sk-live-9988"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Érzékeny API kulcsot tartalmazó fejléc.",
          "en": "Header line containing a live bearer secret.",
          "zh": "包含真实 Bearer 密钥的请求头。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "sed",
            "v": "redacted"
          }
        ],
        "out": [
          "Authorization: Bearer [REDACTED]"
        ],
        "explain": {
          "hu": "A `\\1` visszahivatkozás megtartja a `Bearer ` előtagot és kitakarja a tokent.",
          "en": "Backreference `\\1` keeps `Bearer ` and masks the secret token.",
          "zh": "反向引用 `\\1` 保留 `Bearer ` 前缀并遮蔽密钥。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért érdemes `|` elválasztót használni `/` helyett URL cserénél `sed`-ben?",
        "en": "Why use `|` instead of `/` as the `sed` delimiter when editing URLs?",
        "zh": "在 `sed` 中替换 URL 时为何推荐用 `|` 代替 `/`？"
      },
      "opts": [
        {
          "hu": "Elkerüli a sok `\\/` escape karaktert (leaning toothpick syndrome)",
          "en": "Avoids escaping every slash (`\\/`) inside paths and URLs",
          "zh": "避免对路径和 URL 中的每个斜杠做 `\\/` 转义"
        },
        {
          "hu": "Gyorsabban fordítja a C kódot",
          "en": "Compiles C faster",
          "zh": "加速 C 编译"
        },
        {
          "hu": "Csak macOS-en működik",
          "en": "Only works on macOS",
          "zh": "仅在 macOS 上可用"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `sed` bármelyik `s` utáni karaktert elfogadja elválasztóként (`|`, `#`, `@`).",
        "en": "`sed` accepts any delimiter character right after `s`.",
        "zh": "`sed` 接受紧跟在 `s` 后的任意字符作为分隔符。"
      }
    }
  },
  {
    "id": "jq-basics",
    "num": 16,
    "track": "pipelines",
    "tier": "free",
    "title": {
      "hu": "`jq` JSON szűrés és átalakítás",
      "en": "`jq` JSON Query & Transform",
      "zh": "`jq` JSON 查询与转换"
    },
    "summary": {
      "hu": "Soha ne parse-olj JSON-t regex-szel: használd a `jq` szűrőit és `select(.temp != null)` kifejezést.",
      "en": "Never parse JSON with regex — filter cleanly with `jq` and `select(.temp != null)`.",
      "zh": "切勿用正则解析 JSON：使用 `jq` 与 `select(.temp != null)` 精确过滤。"
    },
    "agenticNote": {
      "hu": "Az LLM API válaszok és MCP JSON-RPC üzenetek feldolgozásának szabványos CLI motorja a `jq`.",
      "en": "`jq` is the standard CLI engine for extracting tool calls and metrics from LLM & MCP JSON payloads.",
      "zh": "`jq` 是解析 LLM 与 MCP JSON 载荷、提取工具调用的标准 CLI 引擎。"
    },
    "code": "json='[{\"id\":\"hill\",\"t\":-7},{\"id\":\"lake\",\"t\":null},{\"id\":\"park\",\"t\":0}]'\nprintf '%s\\n' \"$json\" | jq -r '.[] | select(.t != null) | \"\\(.id)=\\(.t)C\"'",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "items",
            "v": "3 (1 null, 1 zero)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `lake` értéke JSON `null`, a `park` viszont valódi `0`.",
          "en": "`lake` is JSON `null`, while `park` is a real numeric `0`.",
          "zh": "`lake` 为 JSON `null`，而 `park` 是真实的 `0`。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "jq -r",
            "v": "raw lines"
          }
        ],
        "out": [
          "hill=-7C",
          "park=0C"
        ],
        "explain": {
          "hu": "`select(.t != null)` megtartja a `0`-t és kiszűri a `null`-t!",
          "en": "`select(.t != null)` keeps `0` and cleanly drops `null`!",
          "zh": "`select(.t != null)` 保留 `0` 并准确过滤掉 `null`！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért veszélyes `select(.t)` a `select(.t != null)` helyett hőmérsékleteknél?",
        "en": "Why is `select(.t != null)` safer than `select(.t)` in `jq`?",
        "zh": "为什么 `jq` 中 `select(.t != null)` 比 `select(.t)` 更安全？"
      },
      "opts": [
        {
          "hu": "Bár `jq`-ban a `0` igaz, boolean/üres eseteknél az explicit `!= null` minden félreértést kizár",
          "en": "Explicit `!= null` cleanly documents intent and never drops falsy booleans",
          "zh": "显式 `!= null` 语义明确，且绝不会误删 `false` 等假值"
        },
        {
          "hu": "A `select(.t)` törli a fájlt",
          "en": "`select(.t)` deletes the file",
          "zh": "`select(.t)` 会删文件"
        },
        {
          "hu": "A `!= null` nem létezik `jq`-ban",
          "en": "`!= null` does not exist in `jq`",
          "zh": "`jq` 不支持 `!= null`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig légy explicit a `null` szűrésnél JSON adatfolyamokban.",
        "en": "Explicit null checks keep JSON filters unambiguous across numeric and boolean fields.",
        "zh": "在 JSON 流中始终显式判空，避免类型歧义。"
      }
    }
  },
  {
    "id": "jq-construct",
    "num": 17,
    "track": "pipelines",
    "tier": "free",
    "title": {
      "hu": "Biztonságos JSON építés `jq -n --arg`-gal",
      "en": "Safe JSON Construction with `jq -n --arg`",
      "zh": "用 `jq -n --arg` 安全构造 JSON"
    },
    "summary": {
      "hu": "Ne fűzz össze JSON-t string-interpolációval — használj `jq -n --arg` és `--argjson`-t!",
      "en": "Never hand-concatenate JSON strings — pass variables safely via `jq -n --arg` and `--argjson`.",
      "zh": "切勿手动拼接 JSON 字符串——使用 `jq -n --arg` 与 `--argjson` 安全传参。"
    },
    "agenticNote": {
      "hu": "Megakadályozza a JSON-injekciót, amikor az ágens promptja idézőjeleket vagy sortöréseket tartalmaz.",
      "en": "Prevents JSON injection whenever agent prompts contain quotes, newlines, or control characters.",
      "zh": "当智能体提示词包含引号或换行符时，彻底杜绝 JSON 注入。"
    },
    "code": "prompt='Explain \"set -e\"\\nnow'\nmodel=\"gemini-2.5\"\njq -n --arg p \"$prompt\" --arg m \"$model\" --argjson temp 0.2 \\\n  '{model: $m, temperature: $temp, prompt: $p}'",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "prompt",
            "v": "has quotes"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A prompt idézőjeleket tartalmaz — kézi JSON-összefűzéssel elromlana.",
          "en": "The prompt contains double quotes that would break naive string interpolation.",
          "zh": "提示词含双引号，手工拼接会直接破坏 JSON 格式。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "--argjson",
            "v": "temp=0.2"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`--arg` stringként escape-el, `--argjson` pedig natív JSON számot/objektumot ad át.",
          "en": "`--arg` escapes strings safely; `--argjson` injects typed numbers/JSON.",
          "zh": "`--arg` 自动转义字符串，`--argjson` 注入原生数字或 JSON 对象。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "json",
            "v": "valid"
          }
        ],
        "out": [
          "{\"model\":\"gemini-2.5\",\"temperature\":0.2,\"prompt\":\"Explain \\\"set -e\\\"\\\\nnow\"}"
        ],
        "explain": {
          "hu": "A kimenet garantáltan érvényes, tiszta JSON objektum.",
          "en": "Output is guaranteed valid, properly escaped JSON.",
          "zh": "输出结果保证是合法且正确转义的 JSON。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mi a különbség a `jq --arg` és a `jq --argjson` között?",
        "en": "What is the difference between `jq --arg` and `jq --argjson`?",
        "zh": "`jq --arg` 与 `jq --argjson` 有何区别？"
      },
      "opts": [
        {
          "hu": "`--arg` mindig JSON sztringgé escape-eli az értéket, `--argjson` JSON-ként értelmezi (szám, bool, tömb)",
          "en": "`--arg` always encodes as a JSON string; `--argjson` parses native JSON values (numbers, bools, objects)",
          "zh": "`--arg` 始终编码为 JSON 字符串；`--argjson` 解析为原生 JSON 值（数字、布尔、对象）"
        },
        {
          "hu": "Nincs különbség",
          "en": "No difference",
          "zh": "没有区别"
        },
        {
          "hu": "`--argjson` csak YAML-hoz jó",
          "en": "`--argjson` is only for YAML",
          "zh": "`--argjson` 仅用于 YAML"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Számokhoz és booleanshez `--argjson`, felhasználói szöveghez mindig `--arg` kell.",
        "en": "Use `--arg` for untrusted text and `--argjson` for numeric/boolean/structured fields.",
        "zh": "不受信任的文本用 `--arg`，数值/布尔/结构化字段用 `--argjson`。"
      }
    }
  },
  {
    "id": "find-xargs",
    "num": 18,
    "track": "pipelines",
    "tier": "free",
    "title": {
      "hu": "`find -print0` és `xargs -0`",
      "en": "`find -print0` & Parallel `xargs -0`",
      "zh": "`find -print0` 与并行 `xargs -0`"
    },
    "summary": {
      "hu": "Dolgozz fel fájlokat null-bájtos elválasztással (`-print0` / `-0`) és párhuzamossággal (`-P`).",
      "en": "Process arbitrary filenames safely with NUL delimiters (`-print0` / `-0`) and `-P` workers.",
      "zh": "用 NUL 分隔符（`-print0` / `-0`）与 `-P` 并发安全处理任意文件名。"
    },
    "agenticNote": {
      "hu": "Repo-szintű kódellenőrző (`shellcheck`) ágens futtatásakor a `-P 4` négyszeresére gyorsítja a vizsgálatot.",
      "en": "Repo-wide `shellcheck` gates run 4x faster with `xargs -0 -P 4` while staying safe on spaces.",
      "zh": "仓库级 `shellcheck` 门禁借助 `xargs -0 -P 4` 提速 4 倍且无惧空格路径。"
    },
    "code": "find scripts -type f -name '*.sh' -print0 \\\n  | xargs -0 -n 1 -P 4 shellcheck",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "delim",
            "v": "NUL (\\0)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`-print0` a kizárólagos fájlnévben tiltott NUL bájttal választja el az útvonalakat.",
          "en": "`-print0` separates paths with NUL bytes, the only byte forbidden in POSIX filenames.",
          "zh": "`-print0` 使用 POSIX 文件名唯一禁止的 NUL 字节分隔路径。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "workers",
            "v": "4 parallel"
          }
        ],
        "out": [
          "[shellcheck] 12 scripts OK (0 warnings)"
        ],
        "explain": {
          "hu": "`-P 4` legfeljebb 4 párhuzamos `shellcheck` folyamatot futtat egyszerre.",
          "en": "`-P 4` runs up to 4 `shellcheck` workers concurrently.",
          "zh": "`-P 4` 最多并行启动 4 个 `shellcheck` 进程。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért biztonságosabb a `-print0 | xargs -0`, mint a sima `find | xargs`?",
        "en": "Why is `-print0 | xargs -0` safer than plain `find | xargs`?",
        "zh": "为何 `-print0 | xargs -0` 比普通 `find | xargs` 更安全？"
      },
      "opts": [
        {
          "hu": "A szóközöket, idézőjeleket és sortöréseket tartalmazó fájlneveket sem darabolja szét",
          "en": "It never breaks on filenames containing spaces, quotes, or newlines",
          "zh": "即使文件名含空格、引号或换行符也不会拆错"
        },
        {
          "hu": "Kevesebb RAM-ot foglal a kernel",
          "en": "Uses less kernel RAM",
          "zh": "占用更少内核内存"
        },
        {
          "hu": "Automatikusan tömöríti a fájlokat",
          "en": "Auto-compresses files",
          "zh": "自动压缩文件"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "NUL bájt sosem szerepelhet UNIX fájlnévben, így ez az egyetlen 100%-os elválasztó.",
        "en": "NUL is the only character guaranteed never to appear in a UNIX path.",
        "zh": "NUL 是唯一保证不会出现在 UNIX 路径中的字符。"
      }
    }
  },
  {
    "id": "subshells-procsub",
    "num": 19,
    "track": "automation",
    "tier": "free",
    "title": {
      "hu": "Subshell és folyamat-helyettesítés `<(...)`",
      "en": "Subshells & Process Substitution `<(...)`",
      "zh": "子 Shell 与进程替换 `<(...)`"
    },
    "summary": {
      "hu": "Hasonlíts össze két parancs kimenetét ideiglenes fájl nélkül `diff <(cmd1) <(cmd2)` segítségével.",
      "en": "Diff two command outputs directly without temp files using `diff <(cmd1) <(cmd2)`.",
      "zh": "用 `diff <(cmd1) <(cmd2)` 直接比对两条命令输出，无需临时文件。"
    },
    "agenticNote": {
      "hu": "Konfiguráció-drift detektálásnál az ágens másodpercek alatt összeveti a kívánt és éles állapotot.",
      "en": "Drift-detection agents diff desired vs live cluster state in a single one-liner.",
      "zh": "配置漂移检测智能体可用一行命令直接比对期望态与线上态。"
    },
    "code": "diff -u <(printf 'a=1\\nb=2\\n') <(printf 'a=1\\nb=3\\n') || true",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "fd_a",
            "v": "/dev/fd/63"
          },
          {
            "k": "fd_b",
            "v": "/dev/fd/62"
          }
        ],
        "out": [
          "-b=2",
          "+b=3"
        ],
        "explain": {
          "hu": "A `<(...)` névtelen FIFO-ként/FD-ként adja át a kimenetet a `diff`-nek.",
          "en": "`<(...)` exposes each command's output as a virtual `/dev/fd/*` file for `diff`.",
          "zh": "`<(...)` 将每个命令的输出映射为 `/dev/fd/*` 传给 `diff`。"
        }
      },
      {
        "line": 0,
        "state": [
          {
            "k": "diff_exit",
            "v": "1 -> caught"
          }
        ],
        "out": [
          "-b=2",
          "+b=3"
        ],
        "explain": {
          "hu": "A `diff` 1-es kóddal jelzi az eltérést; `|| true` megakadályozza a `set -e` leállást.",
          "en": "`diff` exits 1 when differences exist; `|| true` prevents `set -e` from aborting.",
          "zh": "`diff` 发现差异返回 1，`|| true` 防止触发 `set -e` 中止。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Milyen fájlt hoz létre a `<(cmd)` folyamat-helyettesítés a háttérben?",
        "en": "How does Bash pass `<(cmd)` to the receiving command?",
        "zh": "Bash 底层如何把 `<(cmd)` 传给目标命令？"
      },
      "opts": [
        {
          "hu": "Virtuális fájlleíróként (`/dev/fd/N`) vagy FIFO-ként",
          "en": "As a `/dev/fd/N` file descriptor or named pipe (FIFO)",
          "zh": "作为 `/dev/fd/N` 文件描述符或命名管道（FIFO）"
        },
        {
          "hu": "Egy ZIP archívumként",
          "en": "As a ZIP archive",
          "zh": "作为 ZIP 压缩包"
        },
        {
          "hu": "Környezeti változóként",
          "en": "As an environment variable",
          "zh": "作为环境变量"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így bármilyen fájlt váró parancs (`diff`, `comm`, `jq`) közvetlenül olvashat parancs-kimenetből.",
        "en": "Any file-accepting CLI (`diff`, `comm`, `jq`) can consume command streams directly.",
        "zh": "任何接受文件路径的命令都可直接消费命令输出流。"
      }
    }
  },
  {
    "id": "curl-http",
    "num": 20,
    "track": "automation",
    "tier": "free",
    "title": {
      "hu": "`curl` éles API-hívások és újrapróbálkozás",
      "en": "Production `curl` API Calls & Retries",
      "zh": "生产级 `curl` 调用与重试"
    },
    "summary": {
      "hu": "Használd a `-fsSL`, `--max-time`, `--retry` és `-w '%{http_code}'` kapcsolókat megbízható HTTP hívásokhoz.",
      "en": "Combine `-fsSL`, `--max-time`, `--retry`, and `-w '%{http_code}'` for reliable API calls.",
      "zh": "组合 `-fsSL`、`--max-time`、`--retry` 与 `-w '%{http_code}'` 实现可靠 HTTP 调用。"
    },
    "agenticNote": {
      "hu": "`-f` nélkül a `curl` 500-as szerverhibánál is 0-val térne vissza, becsapva az ágens-hurkot!",
      "en": "Without `-f` (`--fail`), `curl` exits 0 on HTTP 500 responses and fools automated retry gates!",
      "zh": "不加 `-f` 时，`curl` 遇 HTTP 500 仍返回 0，会误导自动化门禁！"
    },
    "code": "curl -fsSL \\\n  --connect-timeout 3 --max-time 10 \\\n  --retry 3 --retry-delay 1 \\\n  -H \"Accept: application/json\" \\\n  \"https://api.example.com/v1/health\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "flags",
            "v": "-f -s -S -L"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`-f`: HTTP >=400 hiba, `-sS`: csendes de hibát kiír, `-L`: átirányítás követése.",
          "en": "`-f` fails on HTTP >=400, `-sS` hides progress bar while showing errors, `-L` follows redirects.",
          "zh": "`-f` 在 HTTP>=400 时失败，`-sS` 隐藏进度条但保留报错，`-L` 跟随重定向。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "timeouts",
            "v": "3s / 10s"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Időkorlát nélkül egy beragadt socket örökre blokkolná a CI jobot.",
          "en": "Without timeouts a hung socket can stall a CI runner indefinitely.",
          "zh": "没有超时限制，挂起的连接会让 CI 永久阻塞。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "status",
            "v": "200 OK"
          }
        ],
        "out": [
          "{\"status\":\"healthy\"}"
        ],
        "explain": {
          "hu": "Sikeres JSON válasz tiszta stdout-on.",
          "en": "Returns clean JSON payload on stdout.",
          "zh": "在 stdout 返回纯净 JSON 响应。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit okoz a `curl -f` (`--fail`) kapcsoló HTTP 404 vagy 503 válasz esetén?",
        "en": "What does `curl -f` (`--fail`) do on HTTP 404 or 503?",
        "zh": "遇到 HTTP 404 或 503 时，`curl -f` 会怎样？"
      },
      "opts": [
        {
          "hu": "Nem-nulla kilépési kóddal (22) tér vissza",
          "en": "Exits with non-zero status code (22)",
          "zh": "以非零状态码（22）退出"
        },
        {
          "hu": "Automatikusan újraindítja a szervert",
          "en": "Restarts the remote server",
          "zh": "自动重启远端服务器"
        },
        {
          "hu": "0-val tér vissza",
          "en": "Exits with 0",
          "zh": "返回 0"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Így a `set -e` és a CI pipeline azonnal észleli a sikertelen API-hívást.",
        "en": "This allows `set -e` and CI pipelines to catch HTTP failures immediately.",
        "zh": "这样 `set -e` 与 CI 流水线能立刻捕获 HTTP 异常。"
      }
    }
  },
  {
    "id": "env-secrets",
    "num": 21,
    "track": "automation",
    "tier": "free",
    "title": {
      "hu": "Környezeti változók és titokkezelés",
      "en": "Environment & Secret Hygiene",
      "zh": "环境变量与密钥卫生"
    },
    "summary": {
      "hu": "Kerüld el a titkok szivárgását a `ps aux` folyamatlistában és a `set -x` nyomkövetésben.",
      "en": "Keep secrets out of `ps aux` command lines and `set -x` debug traces.",
      "zh": "防止密钥泄露到 `ps aux` 进程列表与 `set -x` 调试日志中。"
    },
    "agenticNote": {
      "hu": "Ágens futás közben add át a kulcsot `-H @-` stdin-en vagy fájlleírón, sose parancssori argumentumban!",
      "en": "Pass bearer tokens via stdin/config files (`-K -`) instead of CLI args visible in `ps`.",
      "zh": "通过 stdin 配置（`-K -`）传入令牌，绝不在 `ps` 可见的命令行参数中明文暴露。"
    },
    "code": "set +x\nprintf 'header = \"Authorization: Bearer %s\"\\n' \"${API_TOKEN:?missing}\" \\\n  | curl -fsSL -K - \"https://api.example.com/me\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "xtrace",
            "v": "off"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`set +x` kikapcsolja a parancsok kiírását a titkos szakaszra.",
          "en": "`set +x` disables trace printing around secret handling.",
          "zh": "`set +x` 在涉及密钥的代码段关闭命令回显。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "stdin",
            "v": "curl config"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A token pipe-on át jut el `curl`-höz, nem látszik a `ps aux`-ban.",
          "en": "The token flows over a pipe rather than appearing in process args.",
          "zh": "令牌经由管道传入，不会出现在进程参数列表中。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "auth",
            "v": "verified"
          }
        ],
        "out": [
          "{\"user\":\"ci-bot\"}"
        ],
        "explain": {
          "hu": "`curl -K -` stdin-ről olvassa a fejléc-konfigurációt.",
          "en": "`curl -K -` reads header config from stdin securely.",
          "zh": "`curl -K -` 安全地从 stdin 读取请求头配置。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért kockázatos a `curl -H \"Authorization: Bearer $SECRET\"` több-felhasználós szerveren?",
        "en": "Why is `curl -H \"Authorization: Bearer $SECRET\"` risky on shared hosts?",
        "zh": "在多用户主机上直接写 `curl -H \"Authorization: Bearer $SECRET\"` 有何风险？"
      },
      "opts": [
        {
          "hu": "A parancssori argumentumok láthatóak lehetnek a `ps aux` / `/proc/*/cmdline` kimenetben",
          "en": "Command-line arguments can be inspected via `ps aux` or `/proc/*/cmdline`",
          "zh": "命令行参数可能被 `ps aux` 或 `/proc/*/cmdline` 读取"
        },
        {
          "hu": "A curl nem támogatja a `-H` kapcsolót",
          "en": "curl does not support `-H`",
          "zh": "curl 不支持 `-H`"
        },
        {
          "hu": "Lassabb a DNS feloldás",
          "en": "Slows down DNS resolution",
          "zh": "减慢 DNS 解析"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Használj `-K -` stdin konfigurációt vagy rövid életű fájlleírót.",
        "en": "Use `-K -` over stdin or a 0600 file descriptor instead.",
        "zh": "改用 `-K -` 标准输入配置或 0600 权限文件描述符。"
      }
    }
  },
  {
    "id": "ssh-rsync",
    "num": 22,
    "track": "automation",
    "tier": "free",
    "title": {
      "hu": "`ssh` távoli parancsok és `rsync` szinkron",
      "en": "Remote `ssh` & Atomic `rsync` Deploys",
      "zh": "远程 `ssh` 与原子化 `rsync` 部署"
    },
    "summary": {
      "hu": "Használj `BatchMode=yes`-t és `rsync -az --delete`-et determinisztikus, nem-interaktív telepítéshez.",
      "en": "Use `BatchMode=yes` and `rsync -az --delete` for deterministic non-interactive deploys.",
      "zh": "使用 `BatchMode=yes` 与 `rsync -az --delete` 实现确定性非交互部署。"
    },
    "agenticNote": {
      "hu": "A `BatchMode=yes` garantálja, hogy az ágens soha ne akadjon el egy jelszókérésnél.",
      "en": "`BatchMode=yes` guarantees an autonomous agent never hangs waiting on an interactive password prompt.",
      "zh": "`BatchMode=yes` 确保自主智能体绝不会因交互式密码提示而卡死。"
    },
    "code": "rsync -az --delete --dry-run \\\n  -e \"ssh -o BatchMode=yes -o ConnectTimeout=5\" \\\n  ./dist/ deploy@prod-01:/var/www/app/",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "mode",
            "v": "dry-run"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`--dry-run` előnézetet ad tényleges fájl-módosítás nélkül.",
          "en": "`--dry-run` previews exact file changes before touching production.",
          "zh": "`--dry-run` 在修改生产目录前预览变更清单。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "ssh",
            "v": "BatchMode=yes"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`BatchMode=yes` azonnal hibával kilép, ha nincs SSH kulcs.",
          "en": "`BatchMode=yes` fails fast if key auth is unavailable.",
          "zh": "`BatchMode=yes` 在无密钥认证时立即失败而不挂起。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "synced",
            "v": "preview OK"
          }
        ],
        "out": [
          "sending incremental file list",
          "index.html",
          "app.js"
        ],
        "explain": {
          "hu": "A záró `/` a `./dist/` végén a könyvtár tartalmát másolja, nem magát a mappát.",
          "en": "The trailing slash on `./dist/` syncs directory contents rather than nesting `dist/`.",
          "zh": "`./dist/` 末尾斜杠表示同步目录内容而非嵌套一层 `dist/`。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit akadályoz meg az `ssh -o BatchMode=yes` opció?",
        "en": "What does `ssh -o BatchMode=yes` prevent?",
        "zh": "`ssh -o BatchMode=yes` 能防止什么？"
      },
      "opts": [
        {
          "hu": "Hogy a szkript végtelen ideig várjon interaktív jelszó- vagy passphrase-bekérésre",
          "en": "Scripts hanging forever waiting for interactive password/passphrase prompts",
          "zh": "脚本因等待交互式密码输入而无限挂起"
        },
        {
          "hu": "A titkosítást",
          "en": "Encryption",
          "zh": "禁用加密"
        },
        {
          "hu": "A fájlok tömörítését",
          "en": "File compression",
          "zh": "禁用文件压缩"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Minden CI és ágens SSH parancsban kötelező a `BatchMode=yes`.",
        "en": "Every unattended CI or agent SSH command should set `BatchMode=yes`.",
        "zh": "所有无人值守 CI 与智能体 SSH 调用都应启用 `BatchMode=yes`。"
      }
    }
  },
  {
    "id": "signals-pids",
    "num": 23,
    "track": "automation",
    "tier": "free",
    "title": {
      "hu": "Háttérfolyamatok, `wait` és szignálok",
      "en": "Background Jobs, `wait` & Signals",
      "zh": "后台任务、`wait` 与信号控制"
    },
    "summary": {
      "hu": "Indíts párhuzamos munkákat `&`-del, gyűjtsd be a PID-eket és ellenőrizd mindegyik kilépési kódját `wait`-tel.",
      "en": "Launch concurrent tasks with `&`, track PIDs, and collect every exit status via `wait`.",
      "zh": "用 `&` 启动并发任务，记录 PID，并通过 `wait` 逐一回收退出码。"
    },
    "agenticNote": {
      "hu": "Több mikro-szolgáltatás párhuzamos health-checkje másodpercekre csökkenti a visszacsatolási időt.",
      "en": "Parallel health checks across services cut agent verification latency from minutes to seconds.",
      "zh": "并行检查多个服务健康状态，可将智能体验证耗时从分钟级降至秒级。"
    },
    "code": "pids=()\nfor svc in auth billing weather; do\n  (sleep 0.1; echo \"$svc: up\") &\n  pids+=(\"$!\")\ndone\nfor p in \"${pids[@]}\"; do wait \"$p\"; done",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "bg_jobs",
            "v": "3"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`&` háttérbe teszi a subshellt, `$!` pedig az utolsó háttérfolyamat PID-je.",
          "en": "`&` backgrounds each check; `$!` captures its PID.",
          "zh": "`&` 将任务放入后台，`$!` 记录其 PID。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "wait",
            "v": "all 0"
          }
        ],
        "out": [
          "auth: up",
          "billing: up",
          "weather: up"
        ],
        "explain": {
          "hu": "`wait \"$p\"` megvárja a folyamatot és továbbadja a valódi kilépési kódját!",
          "en": "`wait \"$p\"` awaits each PID and propagates its exact exit status!",
          "zh": "`wait \"$p\"` 等待每个 PID 并准确传播其退出码！"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mit tartalmaz a `$!` speciális változó Bashban?",
        "en": "What does the special variable `$!` hold in Bash?",
        "zh": "Bash 中特殊变量 `$!` 保存了什么？"
      },
      "opts": [
        {
          "hu": "A legutóbb háttérben (`&`) indított folyamat PID-jét",
          "en": "The PID of the most recently backgrounded (`&`) process",
          "zh": "最近启动的后台进程（`&`）的 PID"
        },
        {
          "hu": "Az előző parancs kilépési kódját",
          "en": "The exit code of the previous command",
          "zh": "上一个命令的退出码"
        },
        {
          "hu": "Az aktuális könyvtárat",
          "en": "The current working directory",
          "zh": "当前工作目录"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A PID-ek tömbbe mentésével pontosan ellenőrizhető minden párhuzamos munka sikere.",
        "en": "Capturing `$!` lets you `wait` on each worker and detect individual failures.",
        "zh": "保存 `$!` 即可对每个并发工作进程单独 `wait` 并捕获失败。"
      }
    }
  },
  {
    "id": "flock-locks",
    "num": 24,
    "track": "automation",
    "tier": "free",
    "title": {
      "hu": "Idempotencia és `flock` zárolás",
      "en": "Idempotency & `flock` Locking",
      "zh": "幂等性与 `flock` 文件锁"
    },
    "summary": {
      "hu": "Védd meg a cron/CI szkripteket az átfedő futásoktól kernel-szintű `flock` zárral.",
      "en": "Prevent overlapping cron or deploy runs with atomic kernel-level `flock` locks.",
      "zh": "利用内核级 `flock` 原子锁防止定时任务或部署脚本重叠执行。"
    },
    "agenticNote": {
      "hu": "Ha több ágens egyszerre hívna egy migrációs szkriptet, a `flock -n` biztonságosan sorba állítja vagy elutasítja a duplikátumot.",
      "en": "When multiple agents trigger a migration simultaneously, `flock -n` guarantees single-writer exclusivity.",
      "zh": "多智能体同时触发迁移脚本时，`flock -n` 确保严格的单一写入互斥。"
    },
    "code": "exec 9>/tmp/deploy.lock\nif ! flock -n 9; then\n  echo \"another deploy is running\" >&2\n  exit 1\nfi\necho \"lock acquired, deploying...\"",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "fd9",
            "v": "/tmp/deploy.lock"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Megnyitjuk a 9-es fájlleírót a lockfájlra.",
          "en": "Opens file descriptor 9 pointing to the lockfile.",
          "zh": "打开指向锁文件的文件描述符 9。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "flock -n",
            "v": "acquired"
          }
        ],
        "out": [],
        "explain": {
          "hu": "`-n` nem blokkol: ha foglalt a zár, azonnal hibával tér vissza.",
          "en": "`-n` (non-blocking) fails immediately if another process holds the lock.",
          "zh": "`-n` 为非阻塞模式：若锁被占用则立即返回失败。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "release",
            "v": "auto on exit"
          }
        ],
        "out": [
          "lock acquired, deploying..."
        ],
        "explain": {
          "hu": "A kernel a folyamat kilépésekor (még crash esetén is!) automatikusan feloldja a zárat.",
          "en": "The OS kernel automatically releases the lock on exit — even after a crash!",
          "zh": "进程退出甚至崩溃时，操作系统内核会自动释放该锁。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért jobb a `flock`, mint egy sima `touch /tmp/app.lock` fájl?",
        "en": "Why is `flock` superior to `touch /tmp/app.lock`?",
        "zh": "为什么 `flock` 比简单 `touch /tmp/app.lock` 更可靠？"
      },
      "opts": [
        {
          "hu": "Atomikus és a kernel crash esetén is automatikusan feloldja (nincs beragadt lockfájl)",
          "en": "It is atomic and the kernel auto-releases it on crash (no stale lockfiles)",
          "zh": "原子加锁且崩溃时内核自动释放，不会留下僵尸锁文件"
        },
        {
          "hu": "Színesebb a kimenete",
          "en": "Has colored output",
          "zh": "输出带颜色"
        },
        {
          "hu": "Titkosítja a merevlemezt",
          "en": "Encrypts the disk",
          "zh": "加密磁盘"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `touch` lockfájl `SIGKILL` után örökre beragadna.",
        "en": "A `touch` lockfile stays stuck forever after `SIGKILL`.",
        "zh": "`touch` 创建的锁文件在 `SIGKILL` 后会永久滞留。"
      }
    }
  },
  {
    "id": "makefile-tasks",
    "num": 25,
    "track": "automation",
    "tier": "free",
    "title": {
      "hu": "`Makefile` mint egységes DevOps belépési pont",
      "en": "`Makefile` as Unified DevOps Interface",
      "zh": "以 `Makefile` 作为统一 DevOps 入口"
    },
    "summary": {
      "hu": "Csomagold a lint, test és build parancsokat ön-dokumentáló `.PHONY` targetekbe.",
      "en": "Wrap lint, test, and build commands into self-documenting `.PHONY` targets.",
      "zh": "用自文档化的 `.PHONY` 目标封装 lint、test 与 build 命令。"
    },
    "agenticNote": {
      "hu": "Az ágensek imádják a `make verify` konvenciót: nyelvtől függetlenül egyetlen parancs ellenőrzi a repót.",
      "en": "Agents thrive on `make verify`: one uniform command validates any polyglot repository.",
      "zh": "智能体最适配 `make verify` 约定：无论何种语言仓库，一条命令即可校验。"
    },
    "code": ".PHONY: lint test verify\nlint:\n\tshellcheck *.sh\ntest:\n\tbats tests/\nverify: lint test",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": ".PHONY",
            "v": "lint test verify"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `.PHONY` jelzi, hogy ezek nem fájlnevek, így egy `test` mappa nem töri el a targetet.",
          "en": "`.PHONY` tells Make these are commands, not files on disk.",
          "zh": "`.PHONY` 声明这些目标是命令而非磁盘文件。"
        }
      },
      {
        "line": 2,
        "state": [
          {
            "k": "indent",
            "v": "TAB"
          }
        ],
        "out": [
          "shellcheck *.sh -> OK"
        ],
        "explain": {
          "hu": "Makefile recepteknél kötelező a valódi TAB behúzás.",
          "en": "Recipe lines require literal TAB indentation.",
          "zh": "Makefile 命令行必须使用真实 TAB 缩进。"
        }
      },
      {
        "line": 5,
        "state": [
          {
            "k": "target",
            "v": "verify"
          }
        ],
        "out": [
          "shellcheck *.sh -> OK",
          "bats tests/ -> 8 passed"
        ],
        "explain": {
          "hu": "`make verify` sorban futtatja a `lint` és `test` függőségeket.",
          "en": "`make verify` runs both `lint` and `test` prerequisites in order.",
          "zh": "`make verify` 依次执行 `lint` 与 `test` 前置目标。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért fontos a `.PHONY: test` sor egy `Makefile`-ban?",
        "en": "Why is `.PHONY: test` important in a `Makefile`?",
        "zh": "为什么 `Makefile` 中必须写 `.PHONY: test`？"
      },
      "opts": [
        {
          "hu": "Ha létezik egy `test` nevű fájl vagy mappa, Make különben nem futtatná a receptet",
          "en": "Otherwise Make skips the target if a file or directory named `test` exists",
          "zh": "否则若存在同名 `test` 文件或目录，Make 会误判无需执行"
        },
        {
          "hu": "Gyorsítja a hálózatot",
          "en": "Speeds up networking",
          "zh": "加速网络"
        },
        {
          "hu": "Színezi a terminált",
          "en": "Colorizes terminal output",
          "zh": "给终端上色"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "A `.PHONY` minden nem-fájl feladatnál alapvető best practice.",
        "en": "Always mark task targets `.PHONY` so they always execute.",
        "zh": "所有任务型目标都应标记为 `.PHONY`。"
      }
    }
  },
  {
    "id": "shellcheck-static",
    "num": 26,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "`shellcheck` statikus elemzés",
      "en": "Static Analysis with `shellcheck`",
      "zh": "用 `shellcheck` 进行静态分析"
    },
    "summary": {
      "hu": "Kapd el az SC2086 (idézőjel hiány), SC2155 (`local` + parancs) és subshell hibákat futtatás előtt.",
      "en": "Catch SC2086 (unquoted vars), SC2155 (`local` masking exit codes), and word-splitting bugs statically.",
      "zh": "在运行前静态捕获 SC2086（漏引号）与 SC2155（`local` 掩盖退出码）等缺陷。"
    },
    "agenticNote": {
      "hu": "Minden ágens-által szerkesztett `.sh` fájlnak nulla `shellcheck` figyelmeztetéssel kell átmennie.",
      "en": "Every agent-edited `.sh` file must pass `shellcheck` with zero warnings before merge.",
      "zh": "智能体修改的每个 `.sh` 文件合并前都必须零警告通过 `shellcheck`。"
    },
    "code": "# SC2155 safe pattern: declare first, assign second\nget_sha() {\n  local sha\n  sha=\"$(git rev-parse --short HEAD)\"\n  printf '%s\\n' \"$sha\"\n}",
    "steps": [
      {
        "line": 2,
        "state": [
          {
            "k": "rule",
            "v": "SC2155 avoided"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `local sha=$(cmd)` elnyelné a `cmd` hibakódját — külön sorban viszont `set -e` elkapja!",
          "en": "`local sha=$(cmd)` masks `cmd`'s exit status; separating declaration preserves `set -e`!",
          "zh": "`local sha=$(cmd)` 会掩盖命令退出码；拆成两行才能让 `set -e` 生效！"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "sha",
            "v": "a1b2c3d"
          }
        ],
        "out": [],
        "explain": {
          "hu": "Ha a `git` hibázik, a szkript azonnal leáll.",
          "en": "If `git` fails, the script aborts immediately.",
          "zh": "若 `git` 失败，脚本立即中止。"
        }
      },
      {
        "line": 4,
        "state": [
          {
            "k": "stdout",
            "v": "a1b2c3d"
          }
        ],
        "out": [
          "a1b2c3d"
        ],
        "explain": {
          "hu": "Tiszta, `shellcheck`-tiszta függvény.",
          "en": "Clean, `shellcheck`-passing helper.",
          "zh": "通过 `shellcheck` 的整洁辅助函数。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Miért figyelmeztet a `shellcheck` (SC2155) a `local x=$(false)` sorra?",
        "en": "Why does `shellcheck` flag `local x=$(false)` with SC2155?",
        "zh": "为什么 `shellcheck` 会对 `local x=$(false)` 报 SC2155 警告？"
      },
      "opts": [
        {
          "hu": "Mert a `local` beépített parancs sikeres (0) visszatérési értéke elfedi a `false` hibáját",
          "en": "Because the `local` builtin exits 0 and masks the failure of `$(false)`",
          "zh": "因为 `local` 内建命令返回 0，掩盖了 `$(false)` 的失败"
        },
        {
          "hu": "Mert a `local` csak számokra működik",
          "en": "Because `local` only works for numbers",
          "zh": "因为 `local` 只支持数字"
        },
        {
          "hu": "Mert a `false` nem létezik",
          "en": "Because `false` does not exist",
          "zh": "因为 `false` 不存在"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "Mindig két sorba írd: `local x` majd `x=\"$(cmd)\"`.",
        "en": "Always split into `local x` followed by `x=\"$(cmd)\"`.",
        "zh": "始终拆成两行：`local x` 后再 `x=\"$(cmd)\"`。"
      }
    }
  },
  {
    "id": "bats-testing",
    "num": 27,
    "track": "production",
    "tier": "free",
    "title": {
      "hu": "Egységtesztelés `bats`-szal",
      "en": "Unit Testing Shell Scripts with `bats`",
      "zh": "用 `bats` 编写 Shell 单元测试"
    },
    "summary": {
      "hu": "Írj reprodukálható `@test` eseteket a `run`, `$status` és `$output` változókkal.",
      "en": "Write reproducible `@test` specs checking `$status` and `$output` with Bats.",
      "zh": "用 Bats 的 `run`、`$status` 与 `$output` 编写可复现单元测试。"
    },
    "agenticNote": {
      "hu": "A `bats` tesztek adják az automatikus ellenőrző hurok alapját önjavító DevOps ágensekhez.",
      "en": "Bats tests provide the deterministic oracle for self-healing DevOps coding agents.",
      "zh": "Bats 测试为自愈型 DevOps 编程智能体提供确定性验证基准。"
    },
    "code": "@test \"0C beats -4C while offline is ignored\" {\n  run ./weather.sh 0 -4 \"\"\n  [ \"$status\" -eq 0 ]\n  [ \"$output\" = \"warmest=Hill (0C)\" ]\n}",
    "steps": [
      {
        "line": 0,
        "state": [
          {
            "k": "test",
            "v": "bats @test"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A Bats teszt izolatív környezetben futtatja a parancsot.",
          "en": "Bats runs each `@test` block in isolation.",
          "zh": "Bats 在隔离环境中执行每个 `@test` 用例。"
        }
      },
      {
        "line": 1,
        "state": [
          {
            "k": "status",
            "v": "0"
          },
          {
            "k": "output",
            "v": "warmest=Hill (0C)"
          }
        ],
        "out": [],
        "explain": {
          "hu": "A `run` elfogja a kilépési kódot (`$status`) és a kimenetet (`$output`).",
          "en": "`run` captures both `$status` and `$output` without aborting the test.",
          "zh": "`run` 捕获 `$status` 和 `$output`，不会提前中断测试。"
        }
      },
      {
        "line": 3,
        "state": [
          {
            "k": "result",
            "v": "PASS"
          }
        ],
        "out": [
          "✓ 0C beats -4C while offline is ignored"
        ],
        "explain": {
          "hu": "Igazolja, hogy a `0°C` valódi mérés és az üres szenzor nem zavar be.",
          "en": "Proves `0°C` wins legitimately while empty sensor is excluded.",
          "zh": "验证 `0°C` 正常胜出且空值离线站被排除。"
        }
      }
    ],
    "quiz": {
      "q": {
        "hu": "Mely két változót tölti fel a Bats `run` segédfüggvénye?",
        "en": "Which two variables does the Bats `run` helper populate?",
        "zh": "Bats 的 `run` 辅助函数会填充哪两个变量？"
      },
      "opts": [
        {
          "hu": "`$status` és `$output`",
          "en": "`$status` and `$output`",
          "zh": "`$status` 与 `$output`"
        },
        {
          "hu": "`$code` és `$stdout`",
          "en": "`$code` and `$stdout`",
          "zh": "`$code` 与 `$stdout`"
        },
        {
          "hu": "`$err` és `$res`",
          "en": "`$err` and `$res`",
          "zh": "`$err` 与 `$res`"
        }
      ],
      "ans": 0,
      "exp": {
        "hu": "`$status` a kilépési kód, `$output` a kombinált szöveges kimenet.",
        "en": "`$status` holds the exit code; `$output` holds captured output.",
        "zh": "`$status` 为退出码，`$output` 为捕获的输出文本。"
      }
    }
  }
];
