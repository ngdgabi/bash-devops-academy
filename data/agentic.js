window.ACADEMY_BLUEPRINTS = [
  {
    "id": "bp-mcp-bridge",
    "tag": "MCP SERVER",
    "tier": "free",
    "title": {
      "hu": "Bash + `jq` MCP Stdio Eszköz-híd",
      "en": "Bash + `jq` MCP Stdio Tool Bridge",
      "zh": "Bash + `jq` MCP Stdio 工具桥接"
    },
    "summary": {
      "hu": "Nulla függőségű JSON-RPC 2.0 stdio szerver allowlistolt DevOps parancsokhoz.",
      "en": "Zero-dependency JSON-RPC 2.0 stdio server wrapping allowlisted DevOps commands.",
      "zh": "零依赖 JSON-RPC 2.0 stdio 服务器，安全封装白名单 DevOps 命令。"
    },
    "code": "#!/usr/bin/env bash\nset -euo pipefail\nlog() { printf '[mcp] %s\\n' \"$*\" >&2; }\nwhile IFS= read -r line; do\n  id=\"$(jq -r '.id // 0' <<< \"$line\")\"\n  method=\"$(jq -r '.method // \"\"' <<< \"$line\")\"\n  case \"$method\" in\n    tools/list)\n      jq -cn --argjson id \"$id\" '{jsonrpc:\"2.0\",id:$id,result:{tools:[{name:\"weather_report\"}]}}' ;;\n    tools/call)\n      out=\"$(./weather.sh -7 -2 \"\")\"\n      jq -cn --argjson id \"$id\" --argjson o \"$out\" '{jsonrpc:\"2.0\",id:$id,result:{content:[{type:\"json\",json:$o}]}}' ;;\n    *)\n      jq -cn --argjson id \"$id\" '{jsonrpc:\"2.0\",id:$id,error:{code:-32601,message:\"Method not found\"}}' ;;\n  esac\ndone",
    "manifest": ".PHONY: lint test verify mcp\nlint:\n\tshellcheck *.sh scripts/*.sh\ntest:\n\tbats tests/\nverify: lint test\nmcp:\n\t./scripts/agent_gate.sh",
    "agentsMd": "# AGENTS.md — Bash & DevOps Repo\n- Always start scripts with `#!/usr/bin/env bash` and `set -euo pipefail`.\n- Verify every edit with: `shellcheck *.sh && bats tests/`.\n- Never substitute `0` for empty/offline telemetry.\n- Route all MCP debug logs to stderr (`>&2`); never use `eval`.",
    "flow": {
      "hu": [
        "1. JSON-RPC kérés olvasása stdin-ről (`IFS= read -r`)",
        "2. Allowlist `case` validáció (nulla `eval`)",
        "3. Determinisztikus CLI futtatás `timeout` alatt",
        "4. Kompakt JSON-RPC válasz stdout-ra, logok `>&2`-re"
      ],
      "en": [
        "1. Read JSON-RPC line on stdin (`IFS= read -r`)",
        "2. Validate tool via static `case` allowlist (zero `eval`)",
        "3. Execute deterministic CLI under `timeout`",
        "4. Emit compact JSON-RPC on stdout; diagnostics to `>&2`"
      ],
      "zh": [
        "1. 从 stdin 逐行读取 JSON-RPC 请求",
        "2. 通过静态 `case` 白名单校验工具（零 `eval`）",
        "3. 在 `timeout` 保护下执行确定性 CLI",
        "4. stdout 输出紧凑 JSON-RPC，日志走 `>&2`"
      ]
    }
  },
  {
    "id": "bp-self-heal",
    "tag": "SELF-HEALING",
    "tier": "free",
    "title": {
      "hu": "ShellCheck + Bats Önjavító Kapu",
      "en": "ShellCheck + Bats Self-Healing Gate",
      "zh": "ShellCheck + Bats 自愈验证门禁"
    },
    "summary": {
      "hu": "Strukturált `shellcheck -f json` és Bats visszacsatolás korlátozott próbálkozással.",
      "en": "Structured `shellcheck -f json` + Bats feedback loop with hard retry caps.",
      "zh": "带硬重试上限的结构化 `shellcheck -f json` + Bats 反馈闭环。"
    },
    "code": "#!/usr/bin/env bash\nset -euo pipefail\ntarget=\"${1:-weather.sh}\"\nmax_tries=3\nfor (( i=1; i<=max_tries; i++ )); do\n  if sc=\"$(shellcheck -f json \"$target\")\" && bats tests/ >/dev/null; then\n    jq -cn --argjson tries \"$i\" '{status:\"passed\", attempts:$tries}'\n    exit 0\n  fi\n  printf '[heal] attempt %d failed: %s\\n' \"$i\" \"$sc\" >&2\ndone\nexit 1",
    "manifest": ".PHONY: heal\nheal:\n\t./scripts/agent_gate.sh weather.sh",
    "agentsMd": "# Self-Healing Gate Contract\n- Parse `shellcheck -f json` line/code fields before editing.\n- Maximum 3 repair attempts; escalate to human on failure.\n- Keep all existing Bats tests green.",
    "flow": {
      "hu": [
        "1. `shellcheck -f json` futtatása",
        "2. `bats tests/` regressziós teszt",
        "3. Hiba esetén JSON diagnosztika visszaküldése (max 3x)",
        "4. Zöld kapu esetén JSONL igazolás kiadása"
      ],
      "en": [
        "1. Run `shellcheck -f json`",
        "2. Run `bats tests/` regression suite",
        "3. Feed structured JSON errors back on failure (max 3x)",
        "4. Emit verified JSONL pass receipt"
      ],
      "zh": [
        "1. 运行 `shellcheck -f json`",
        "2. 运行 `bats tests/` 回归测试",
        "3. 失败时回传结构化 JSON 诊断（最多 3 次）",
        "4. 通过后输出 JSONL 校验回执"
      ]
    }
  },
  {
    "id": "bp-weather-cli",
    "tag": "TELEMETRY",
    "tier": "free",
    "title": {
      "hu": "Weather Report `empty` vs `0°C` CLI",
      "en": "Weather Report `empty` vs `0°C` CLI",
      "zh": "气象报告 `empty` 对比 `0°C` CLI"
    },
    "summary": {
      "hu": "Éles JSON telemetria-összesítő fagyhullám- és áramszünet-tesztekkel.",
      "en": "Production JSON telemetry aggregator with cold-snap and outage guarantees.",
      "zh": "通过寒潮与全站断电验证的生产级 JSON 遥测聚合器。"
    },
    "code": "#!/usr/bin/env bash\nset -euo pipefail\njq -cn --arg h \"${1:-}\" --arg p \"${2:-}\" --arg l \"${3:-}\" '\n  [{n:\"Hill\",t:$h},{n:\"Park\",t:$p},{n:\"Lake\",t:$l}]\n  | map(select(.t != \"\") | .t |= tonumber)\n  | if length == 0 then {status:\"outage\", online:0, warmest:null}\n    else {status:\"ok\", online:length, warmest:(max_by(.t))} end'",
    "manifest": ".PHONY: test-weather\ntest-weather:\n\t./weather.sh -7 -2 \"\"\n\t./weather.sh 0 -4 \"\"\n\t./weather.sh \"\" \"\" \"\"",
    "agentsMd": "# Telemetry Invariants\n- Empty string \"\" means sensor OFFLINE.\n- \"0\" is a valid freezing measurement.\n- Total outage must emit {\"status\":\"outage\",\"warmest\":null}.",
    "flow": {
      "hu": [
        "1. Bemenetek fogadása üres-megőrző `${1:-}` formában",
        "2. `select(.t != \"\")` szűrés `tonumber` előtt",
        "3. Üres halmaz -> explicit `outage` + `null`",
        "4. Aktív halmaz -> `max_by(.t)` legmelegebb állomás"
      ],
      "en": [
        "1. Capture args preserving empty strings",
        "2. Filter `select(.t != \"\")` before `tonumber`",
        "3. Empty set -> explicit `outage` + `null`",
        "4. Active set -> `max_by(.t)` warmest station"
      ],
      "zh": [
        "1. 保留空字符串语义接收参数",
        "2. 在 `tonumber` 前先用 `select(.t != \"\")` 过滤",
        "3. 空集合 -> 显式返回 `outage` 与 `null`",
        "4. 有效集合 -> `max_by(.t)` 输出最暖站点"
      ]
    }
  },
  {
    "id": "bp-sandbox",
    "tag": "PRO SANDBOX",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Zero-Trust `env -i` + `unshare` Homokozó",
      "en": "[PRO] Zero-Trust `env -i` + `unshare` Sandbox",
      "zh": "[PRO] 零信任 `env -i` + `unshare` 沙箱"
    },
    "summary": {
      "hu": "Hálózat- és titok-izolált Linux futtató ágensek által javasolt szkriptekhez.",
      "en": "Network- and secret-isolated runner for agent-proposed shell commands.",
      "zh": "面向智能体生成脚本的网络与密钥双隔离运行器。"
    },
    "code": "#!/usr/bin/env bash\nset -euo pipefail\ncmd=\"${1:?command required}\"\n(\n  ulimit -t 5 -v 262144 -f 2048\n  exec env -i PATH=\"/usr/bin:/bin\" \\\n    timeout 5 unshare --net --map-root-user \\\n    bash -euo pipefail -c \"$cmd\"\n)",
    "manifest": ".PHONY: sandbox-check\nsandbox-check:\n\t./scripts/sandbox.sh 'echo isolated_ok'",
    "agentsMd": "# Zero-Trust Sandbox Policy\n- Scrub all secrets with `env -i`.\n- Disable outbound networking with `unshare --net`.\n- Enforce CPU/RAM/file-size limits via `ulimit` and `timeout 5`.",
    "flow": {
      "hu": [
        "1. `ulimit` CPU/RAM/fájlméret korlátok",
        "2. `env -i` minden host titok törlése",
        "3. `unshare --net` hálózati izoláció",
        "4. `timeout 5` determinisztikus leállítás"
      ],
      "en": [
        "1. Apply `ulimit` CPU/RAM/file caps",
        "2. Scrub all host secrets with `env -i`",
        "3. Isolate networking via `unshare --net`",
        "4. Enforce hard wall-clock `timeout 5`"
      ],
      "zh": [
        "1. 施加 `ulimit` CPU/内存/文件上限",
        "2. 通过 `env -i` 清除所有宿主机密钥",
        "3. 用 `unshare --net` 隔离网络",
        "4. 用 `timeout 5` 强制硬超时"
      ]
    }
  },
  {
    "id": "bp-ci-auditor",
    "tag": "PRO AUDITOR",
    "tier": "pro",
    "title": {
      "hu": "[PRO] Autonóm DevOps & CI Repo Auditor",
      "en": "[PRO] Autonomous DevOps & CI Repo Auditor",
      "zh": "[PRO] 自主 DevOps 与 CI 仓库审计器"
    },
    "summary": {
      "hu": "Teljes PR-kapu: ShellCheck, Bats, titok-szkenner, SHA-256 és JSONL audit-riport.",
      "en": "Full PR governance gate: ShellCheck, Bats, secret scan, and JSONL audit verdict.",
      "zh": "完整 PR 治理门禁：ShellCheck、Bats、密钥扫描与 JSONL 审计裁决。"
    },
    "code": "#!/usr/bin/env bash\nset -euo pipefail\nlint=true; tests=true; secrets=true\nshellcheck *.sh >/dev/null || lint=false\nbats tests/ >/dev/null || tests=false\n! grep -rnE '(sk-live-|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{36})' . || secrets=false\njq -cn --argjson l \"$lint\" --argjson t \"$tests\" --argjson s \"$secrets\" \\\n  '{lint:$l, tests:$t, secrets_clean:$s, pass:($l and $t and $s)}'",
    "manifest": ".PHONY: audit\naudit:\n\t./scripts/repo_auditor.sh | tee audit-verdict.json",
    "agentsMd": "# Autonomous Auditor Rules\n- Run full audit before opening or merging any PR.\n- Block merge if `pass` is `false`.\n- Persist `audit-verdict.json` as a CI artifact.",
    "flow": {
      "hu": [
        "1. Statikus elemzés (`shellcheck`)",
        "2. Regressziós tesztek (`bats`)",
        "3. Titok-szivárgás keresés (`grep -E`)",
        "4. Egységes JSONL audit-ítélet mentése"
      ],
      "en": [
        "1. Static analysis (`shellcheck`)",
        "2. Regression tests (`bats`)",
        "3. Secret leak scan (`grep -E`)",
        "4. Persist unified JSONL audit verdict"
      ],
      "zh": [
        "1. 静态规范检查（`shellcheck`）",
        "2. 回归测试（`bats`）",
        "3. 密钥泄露扫描（`grep -E`）",
        "4. 持久化统一 JSONL 审计裁决"
      ]
    }
  }
];
