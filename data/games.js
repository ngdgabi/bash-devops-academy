window.ACADEMY_GAMES = {
  "predict": [
    {
      "title": {
        "hu": "Üres változó aritmetikában",
        "en": "Empty Var in Arithmetic",
        "zh": "算术中的空变量"
      },
      "prompt": {
        "hu": "Mit ír ki ez a Bash részlet?",
        "en": "What does this Bash snippet output?",
        "zh": "这段 Bash 代码会输出什么？"
      },
      "code": "lake=\"\"\n[[ -n \"$lake\" ]] && echo \"online\" || echo \"offline\"",
      "options": [
        {
          "hu": "`offline`",
          "en": "`offline`",
          "zh": "`offline`"
        },
        {
          "hu": "`online`",
          "en": "`online`",
          "zh": "`online`"
        },
        {
          "hu": "`0`",
          "en": "`0`",
          "zh": "`0`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "Az üres sztringre `-n` hamis, így a `||` ág fut le.",
        "en": "`-n` is false on an empty string, so the `||` branch runs.",
        "zh": "空字符串的 `-n` 为假，因此执行 `||` 分支。"
      }
    },
    {
      "title": {
        "hu": "0°C nem üres!",
        "en": "0°C Is Not Empty!",
        "zh": "0°C 不是空值！"
      },
      "prompt": {
        "hu": "Mit ad vissza a `jq` szűrő?",
        "en": "What does this `jq` filter output?",
        "zh": "这条 `jq` 过滤器输出什么？"
      },
      "code": "echo '[{\"n\":\"Hill\",\"t\":0},{\"n\":\"Lake\",\"t\":null}]' | jq -r '[.[] | select(.t != null)] | length'",
      "options": [
        "1",
        "0",
        "2"
      ],
      "answer": 0,
      "explain": {
        "hu": "A `0 != null` igaz, `null != null` hamis — 1 online állomás marad.",
        "en": "`0 != null` is true and `null != null` is false, leaving 1 active station.",
        "zh": "`0 != null` 为真而 `null != null` 为假，保留 1 座在线站。"
      }
    },
    {
      "title": {
        "hu": "Paraméter alapérték `:-`",
        "en": "Default Expansion `:-`",
        "zh": "默认值展开 `:-`"
      },
      "prompt": {
        "hu": "Mi jelenik meg a terminálon?",
        "en": "What prints to stdout?",
        "zh": "终端会打印什么？"
      },
      "code": "PORT=\"\"\necho \"${PORT:-4216}\"",
      "options": [
        "4216",
        "(empty line)",
        "PORT"
      ],
      "answer": 0,
      "explain": {
        "hu": "A `:-` üres és nem definiált változónál is az alapértéket adja.",
        "en": "`:-` falls back when the variable is unset OR empty.",
        "zh": "`:-` 在变量未定义或为空时均回退至默认值。"
      }
    },
    {
      "title": {
        "hu": "`pipefail` hatása",
        "en": "Effect of `pipefail`",
        "zh": "`pipefail` 的效果"
      },
      "prompt": {
        "hu": "Mi lesz `$?` értéke a végén?",
        "en": "What exit code does this pipeline return?",
        "zh": "该管道最终返回什么退出码？"
      },
      "code": "set -o pipefail\nfalse | true\necho $?",
      "options": [
        "1",
        "0",
        "2"
      ],
      "answer": 0,
      "explain": {
        "hu": "`pipefail` továbbadja a jobb-legszélső hibázó parancs (`false` -> 1) kódját.",
        "en": "`pipefail` propagates the exit status of the failing `false` stage (1).",
        "zh": "`pipefail` 传播失败阶段 `false` 的退出码（1）。"
      }
    },
    {
      "title": {
        "hu": "Tömb kibontás",
        "en": "Array Element Count",
        "zh": "数组元素计数"
      },
      "prompt": {
        "hu": "Hány argumentumot kap a függvény?",
        "en": "How many arguments does `count` receive?",
        "zh": "`count` 函数会收到几个参数？"
      },
      "code": "count() { echo \"$#\"; }\narr=(\"hill station\" \"park\")\ncount \"${arr[@]}\"",
      "options": [
        "2",
        "3",
        "1"
      ],
      "answer": 0,
      "explain": {
        "hu": "`\"${arr[@]}\"` megőrzi a szóközös `hill station` elemet egyetlen argumentumként.",
        "en": "`\"${arr[@]}\"` preserves `\"hill station\"` as a single argument.",
        "zh": "`\"${arr[@]}\"` 将 `\"hill station\"` 完整保留为单个参数。"
      }
    }
  ],
  "builder": [
    {
      "title": {
        "hu": "Biztonságos szkript fejléc",
        "en": "Safe Script Header",
        "zh": "安全脚本头部"
      },
      "hint": {
        "hu": "Shebang -> `set -euo pipefail` -> ideiglenes mappa -> `trap EXIT`.",
        "en": "Shebang -> strict mode -> `mktemp` -> `trap EXIT`.",
        "zh": "Shebang -> 严格模式 -> `mktemp` -> `trap EXIT`。"
      },
      "correctLines": [
        "#!/usr/bin/env bash",
        "set -euo pipefail",
        "tmp=\"$(mktemp -d)\"",
        "trap 'rm -rf \"$tmp\"' EXIT"
      ],
      "scrambledOrder": [
        2,
        0,
        3,
        1
      ]
    },
    {
      "title": {
        "hu": "SC2155-biztos függvény",
        "en": "SC2155-Safe Function",
        "zh": "避免 SC2155 的函数"
      },
      "hint": {
        "hu": "Előbb `local sha`, majd a parancs-helyettesítés külön sorban!",
        "en": "Declare `local sha` before assigning from `$(...)`.",
        "zh": "先声明 `local sha`，再另起一行赋值！"
      },
      "correctLines": [
        "get_sha() {",
        "  local sha",
        "  sha=\"$(git rev-parse --short HEAD)\"",
        "  printf '%s\\n' \"$sha\"",
        "}"
      ],
      "scrambledOrder": [
        0,
        2,
        1,
        4,
        3
      ]
    },
    {
      "title": {
        "hu": "Atomikus Blue/Green csere",
        "en": "Atomic Blue/Green Cutover",
        "zh": "原子蓝绿切换"
      },
      "hint": {
        "hu": "Előbb health-check, aztán staged symlink, végül atomikus `mv -Tf`!",
        "en": "Health check first, then staged symlink, then atomic `mv -Tf`.",
        "zh": "先健康探测，再建临时软链，最后原子 `mv -Tf`。"
      },
      "correctLines": [
        "curl -fsSL http://127.0.0.1:8082/health >/dev/null",
        "ln -sfn /srv/releases/v2 /srv/current.next",
        "mv -Tf /srv/current.next /srv/current"
      ],
      "scrambledOrder": [
        2,
        0,
        1
      ]
    }
  ],
  "arena": [
    {
      "title": {
        "hu": "ShellCheck Aréna #1: Szóközös fájlnév",
        "en": "ShellCheck Arena #1: Spaces in Filename",
        "zh": "ShellCheck 竞技场 #1：含空格文件名"
      },
      "scenario": {
        "hu": "Melyik sor javítja ki a SC2086 hibát?",
        "en": "Which fix properly resolves ShellCheck SC2086?",
        "zh": "哪项修复正确解决了 ShellCheck SC2086？"
      },
      "code": "file=\"my report.txt\"\nrm $file",
      "options": [
        {
          "hu": "`rm -- \"$file\"`",
          "en": "`rm -- \"$file\"`",
          "zh": "`rm -- \"$file\"`"
        },
        {
          "hu": "`rm '$file'`",
          "en": "`rm '$file'`",
          "zh": "`rm '$file'`"
        },
        {
          "hu": "`rm $file*`",
          "en": "`rm $file*`",
          "zh": "`rm $file*`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A kettős idézőjel megvédi a szóközt, a `--` pedig a `-` kezdetű fájlneveket is!",
        "en": "Double quotes protect spaces and `--` protects filenames starting with `-`.",
        "zh": "双引号保护空格，`--` 还能防范以 `-` 开头的文件名。"
      }
    },
    {
      "title": {
        "hu": "ShellCheck Aréna #2: Subshell változóvesztés",
        "en": "ShellCheck Arena #2: Pipe Subshell Scope",
        "zh": "ShellCheck 竞技场 #2：管道子 Shell 作用域"
      },
      "scenario": {
        "hu": "Miért marad `count=0` a ciklus után?",
        "en": "Why does `count` stay `0` after this pipeline?",
        "zh": "为什么循环结束后 `count` 仍为 `0`？"
      },
      "code": "count=0\nprintf 'a\\nb\\n' | while read -r _; do (( count++ )); done\necho \"$count\"",
      "options": [
        {
          "hu": "A pipe jobb oldala külön subshellben fut; használj `while ... done < <(cmd)` folyamat-helyettesítést!",
          "en": "The pipeline runs `while` in a subshell; redirect via `done < <(cmd)` instead!",
          "zh": "管道右侧在子 Shell 运行；应改用 `done < <(cmd)` 进程替换！"
        },
        {
          "hu": "A `(( count++ ))` hibás szintaxis",
          "en": "`(( count++ ))` is invalid syntax",
          "zh": "`(( count++ ))` 语法错误"
        },
        {
          "hu": "A `printf` nem írt ki semmit",
          "en": "`printf` printed nothing",
          "zh": "`printf` 没有输出"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A subshell változásai nem jutnak vissza a szülő shellbe — a `< <(cmd)` megoldja.",
        "en": "Subshell variable updates are discarded on exit; `< <(cmd)` keeps `while` in the parent shell.",
        "zh": "子 Shell 变量修改不会回传父 Shell，`< <(cmd)` 可彻底解决。"
      }
    },
    {
      "title": {
        "hu": "ShellCheck Aréna #3: JSON építés",
        "en": "ShellCheck Arena #3: Safe JSON Payload",
        "zh": "ShellCheck 竞技场 #3：安全构造 JSON"
      },
      "scenario": {
        "hu": "Hogyan kerüld el a JSON-injekciót tetszőleges `$msg` szövegnél?",
        "en": "How do you prevent JSON injection for arbitrary `$msg`?",
        "zh": "如何防止任意 `$msg` 引发 JSON 注入？"
      },
      "code": "msg='hello \"world\"'",
      "options": [
        {
          "hu": "`jq -cn --arg m \"$msg\" '{msg:$m}'`",
          "en": "`jq -cn --arg m \"$msg\" '{msg:$m}'`",
          "zh": "`jq -cn --arg m \"$msg\" '{msg:$m}'`"
        },
        {
          "hu": "`echo \"{\\\"msg\\\":\\\"$msg\\\"}\"`",
          "en": "`echo \"{\\\"msg\\\":\\\"$msg\\\"}\"`",
          "zh": "`echo \"{\\\"msg\\\":\\\"$msg\\\"}\"`"
        },
        {
          "hu": "`eval \"echo $msg\"`",
          "en": "`eval \"echo $msg\"`",
          "zh": "`eval \"echo $msg\"`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "`jq --arg` minden speciális JSON karaktert hibátlanul escape-el.",
        "en": "`jq --arg` escapes every quote, newline, and control character safely.",
        "zh": "`jq --arg` 自动安全转义所有引号、换行和控制字符。"
      }
    },
    {
      "title": {
        "hu": "ShellCheck Aréna #4: `cd` hibaellenőrzés",
        "en": "ShellCheck Arena #4: Guarded `cd`",
        "zh": "ShellCheck 竞技场 #4：受保护的 `cd`"
      },
      "scenario": {
        "hu": "Mi történhet, ha a `cd /srv/build` sikertelen és utána `rm -rf *` jön?",
        "en": "What protects `cd /srv/build` before `rm -rf *`?",
        "zh": "在 `rm -rf *` 之前如何保护 `cd /srv/build`？"
      },
      "code": "cd /srv/build || exit 1",
      "options": [
        {
          "hu": "A `|| exit 1` azonnal leállítja a szkriptet, nehogy rossz könyvtárat töröljön",
          "en": "`|| exit 1` aborts immediately so you never delete the wrong directory",
          "zh": "`|| exit 1` 立即中止，绝不会误删当前目录"
        },
        {
          "hu": "Újra létrehozza a mappát",
          "en": "Recreates the directory",
          "zh": "重新创建目录"
        },
        {
          "hu": "Felesleges, a `cd` sose hibázik",
          "en": "Unnecessary, `cd` never fails",
          "zh": "多余，`cd` 从不失败"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "ShellCheck SC2164 mindig megköveteli a `cd ... || exit` védelmet.",
        "en": "ShellCheck SC2164 enforces `cd ... || exit` to prevent catastrophic deletes.",
        "zh": "ShellCheck SC2164 强制要求 `cd ... || exit` 防止灾难性误删。"
      }
    }
  ],
  "agentRouter": [
    {
      "title": {
        "hu": "Ágens Router #1: 500-as HTTP hiba",
        "en": "Agent Router #1: Silent HTTP 500",
        "zh": "智能体路由 #1：静默 HTTP 500"
      },
      "scenario": {
        "hu": "Az ágens CI lépése zöld marad, pedig az API 503-at ad vissza `curl`-ben. Mit javíts?",
        "en": "An agent CI step reports green even though the API returns HTTP 503 via `curl`. What should you add?",
        "zh": "API 返回 HTTP 503 时智能体 CI 仍显示绿色，应添加什么？"
      },
      "options": [
        {
          "hu": "Add hozzá a `-f` (`--fail`) kapcsolót és `--max-time` időkorlátot",
          "en": "Add `-f` (`--fail`) plus `--max-time` timeout",
          "zh": "添加 `-f`（`--fail`）与 `--max-time` 超时"
        },
        {
          "hu": "Kapcsold ki a `set -e`-t",
          "en": "Disable `set -e`",
          "zh": "关闭 `set -e`"
        },
        {
          "hu": "Írd ki a választ `/dev/null`-ba",
          "en": "Redirect to `/dev/null`",
          "zh": "重定向到 `/dev/null`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "`-f` nem-nulla kóddal (22) jelzi a 4xx/5xx hibát.",
        "en": "`-f` exits 22 on HTTP 4xx/5xx so the pipeline catches it.",
        "zh": "`-f` 在 4xx/5xx 时以 22 退出，让流水线立即拦截。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #2: Beragadt SSH deploy",
        "en": "Agent Router #2: Hung SSH Deploy",
        "zh": "智能体路由 #2：SSH 部署卡死"
      },
      "scenario": {
        "hu": "A telepítő ágens 30 percig áll egy új hoston, mert SSH jelszóra vár. Mi a megoldás?",
        "en": "A deploy agent hangs for 30 minutes on a new host waiting for an SSH password. Best fix?",
        "zh": "部署智能体因等待 SSH 密码卡死 30 分钟，最佳修复方案是？"
      },
      "options": [
        {
          "hu": "`ssh -o BatchMode=yes -o ConnectTimeout=5` + `timeout 30`",
          "en": "`ssh -o BatchMode=yes -o ConnectTimeout=5` + `timeout 30`",
          "zh": "`ssh -o BatchMode=yes -o ConnectTimeout=5` + `timeout 30`"
        },
        {
          "hu": "Növeld a CI timeoutot 6 órára",
          "en": "Increase CI timeout to 6 hours",
          "zh": "把 CI 超时调到 6 小时"
        },
        {
          "hu": "Írd bele a jelszót a szkriptbe",
          "en": "Hardcode the password in the script",
          "zh": "在脚本里硬编码密码"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "`BatchMode=yes` sosem vár interaktív bevitelre.",
        "en": "`BatchMode=yes` fails fast instead of waiting on a TTY.",
        "zh": "`BatchMode=yes` 无交互立即失败。"
      }
    },
    {
      "title": {
        "hu": "Ágens Router #3: Párhuzamos migráció",
        "en": "Agent Router #3: Overlapping Cron",
        "zh": "智能体路由 #3：并发迁移冲突"
      },
      "scenario": {
        "hu": "Két ágens egyszerre indította el ugyanazt a backup/migrációs szkriptet. Mivel véded ki?",
        "en": "Two agents triggered the same migration script at once. What prevents corruption?",
        "zh": "两个智能体同时触发同一迁移脚本，如何防冲突？"
      },
      "options": [
        {
          "hu": "`flock -n 9` atomikus kernel zárral",
          "en": "Atomic kernel lock via `flock -n 9`",
          "zh": "使用 `flock -n 9` 内核原子锁"
        },
        {
          "hu": "`sleep 1` a szkript elején",
          "en": "`sleep 1` at the top",
          "zh": "开头加 `sleep 1`"
        },
        {
          "hu": "`echo locked > /tmp/l`",
          "en": "`echo locked > /tmp/l`",
          "zh": "`echo locked > /tmp/l`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `flock` atomikus és crash után is automatikusan felszabadul.",
        "en": "`flock` is atomic and auto-releases on process exit.",
        "zh": "`flock` 具备原子性且进程退出自动释放。"
      }
    }
  ],
  "mcpLab": [
    {
      "title": {
        "hu": "MCP Lab #1: Stdout tisztaság",
        "en": "MCP Lab #1: Stdout Framing",
        "zh": "MCP 实验 #1：Stdout 帧隔离"
      },
      "question": {
        "hu": "Mi a hiba ebben a Bash MCP bridge-ben?",
        "en": "What is wrong with this Bash MCP tool handler?",
        "zh": "这段 Bash MCP 处理器有什么缺陷？"
      },
      "code": "echo \"calling weather tool\"\njq -cn '{jsonrpc:\"2.0\",id:1,result:{ok:true}}'",
      "options": [
        {
          "hu": "Az 1. sor stdout-ra ír — kötelező `>&2` stderr-re tenni!",
          "en": "Line 1 writes plain text to stdout — it MUST go to stderr (`>&2`)!",
          "zh": "第 1 行将纯文本写到 stdout——必须改为 stderr（`>&2`）！"
        },
        {
          "hu": "A `jq -cn` hibás",
          "en": "`jq -cn` is invalid",
          "zh": "`jq -cn` 无效"
        },
        {
          "hu": "Az `id` nem lehet 1",
          "en": "`id` cannot be 1",
          "zh": "`id` 不能为 1"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "MCP stdio csak valid JSON-RPC sorokat fogad el stdout-on.",
        "en": "MCP stdio reserves stdout exclusively for JSON-RPC frames.",
        "zh": "MCP stdio 的 stdout 仅允许 JSON-RPC 帧。"
      }
    },
    {
      "title": {
        "hu": "MCP Lab #2: Parancs-injekció",
        "en": "MCP Lab #2: Command Injection",
        "zh": "MCP 实验 #2：命令注入防御"
      },
      "question": {
        "hu": "Hogyan hívj meg eszközt biztonságosan a JSON-RPC `tool` mező alapján?",
        "en": "How should you dispatch an incoming MCP `tool` name safely?",
        "zh": "如何根据传入的 MCP `tool` 名称安全分发命令？"
      },
      "code": "# Incoming: {\"params\":{\"name\":\"weather; rm -rf /\"}}",
      "options": [
        {
          "hu": "Fix `case \"$tool\" in weather) ... ;; *) exit 1 ;; esac` allowlisttel (sose `eval`!)",
          "en": "With a fixed `case \"$tool\" in weather) ... ;; *) exit 1 ;; esac` allowlist (never `eval`!)",
          "zh": "用固定 `case` 白名单分发，绝不用 `eval`！"
        },
        {
          "hu": "`eval \"$tool\"`",
          "en": "`eval \"$tool\"`",
          "zh": "`eval \"$tool\"`"
        },
        {
          "hu": "`bash -c \"$tool\"`",
          "en": "`bash -c \"$tool\"`",
          "zh": "`bash -c \"$tool\"`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "A `case` allowlist minden nem engedélyezett bemenetet elutasít.",
        "en": "A static `case` allowlist blocks command injection completely.",
        "zh": "静态 `case` 白名单彻底杜绝命令注入。"
      }
    },
    {
      "title": {
        "hu": "MCP Lab #3: Titok-szivárgás homokozóban",
        "en": "MCP Lab #3: Sandbox Env Scrubbing",
        "zh": "MCP 实验 #3：沙箱环境变量清洗"
      },
      "question": {
        "hu": "Melyik prefix távolítja el a host API kulcsait egy alfolyamat indítása előtt?",
        "en": "Which wrapper removes inherited host secrets before running an untrusted tool?",
        "zh": "哪个命令前缀可在运行不可信工具前清除继承的宿主机密钥？"
      },
      "code": "___ PATH=\"/usr/bin:/bin\" timeout 5 ./untrusted.sh",
      "options": [
        {
          "hu": "`env -i`",
          "en": "`env -i`",
          "zh": "`env -i`"
        },
        {
          "hu": "`export -p`",
          "en": "`export -p`",
          "zh": "`export -p`"
        },
        {
          "hu": "`source`",
          "en": "`source`",
          "zh": "`source`"
        }
      ],
      "answer": 0,
      "explain": {
        "hu": "`env -i` teljesen tiszta környezettel indítja a folyamatot.",
        "en": "`env -i` clears all inherited variables before setting explicit allowlisted ones.",
        "zh": "`env -i` 清空全部继承环境变量，仅保留显式白名单变量。"
      }
    }
  ]
};
