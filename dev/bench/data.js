window.BENCHMARK_DATA = {
  "lastUpdate": 1796971158369,
  "repoUrl": "https://github.com/AreteDriver/arete-mind",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "AreteDriver@gmail.com",
            "name": "James C. Young",
            "username": "AreteDriver"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fd7af6168a1d293c76583c639e97ebedd6a3fa0b",
          "message": "fix(docs): use supported Python handler options (#167)",
          "timestamp": "2026-12-04T18:24:56-08:00",
          "tree_id": "d2beff7416d9fb2064bf7c5b68cd45710231de3f",
          "url": "https://github.com/Arete-Consortium/animus/commit/fd7af6168a1d293c76583c639e97ebedd6a3fa0b"
        },
        "date": 1796438601990,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::TestMemorySerdeBenchmark::test_memory_serde_500",
            "value": 400.0558287154961,
            "unit": "iter/sec",
            "range": "stddev: 0.00012667965432939325",
            "extra": "mean: 2.499651119222064 msec\nrounds: 411"
          },
          {
            "name": "tests/test_benchmarks.py::TestConversationSerdeBenchmark::test_conversation_serde_50msg",
            "value": 884.3253158143106,
            "unit": "iter/sec",
            "range": "stddev: 0.000036868445838277985",
            "extra": "mean: 1.1308055781250286 msec\nrounds: 896"
          },
          {
            "name": "tests/test_benchmarks.py::TestDetectModeBenchmark::test_detect_mode_1000",
            "value": 304.81323855739686,
            "unit": "iter/sec",
            "range": "stddev: 0.000193502371279128",
            "extra": "mean: 3.280697402556216 msec\nrounds: 313"
          },
          {
            "name": "tests/test_benchmarks.py::TestEntitySearchBenchmark::test_entity_search_200",
            "value": 2693.9054811057495,
            "unit": "iter/sec",
            "range": "stddev: 0.000007718997144911476",
            "extra": "mean: 371.2082725298649 usec\nrounds: 2763"
          },
          {
            "name": "tests/test_benchmarks.py::TestLocalSearchBenchmark::test_local_search_500",
            "value": 4880.149810215891,
            "unit": "iter/sec",
            "range": "stddev: 0.000012706983137752286",
            "extra": "mean: 204.91174223927388 usec\nrounds: 4993"
          },
          {
            "name": "tests/test_benchmarks.py::TestWorkflowParseBenchmark::test_parse_20_step_workflow",
            "value": 23307.75454632278,
            "unit": "iter/sec",
            "range": "stddev: 0.0000024749397891158936",
            "extra": "mean: 42.90417586183857 usec\nrounds: 23871"
          },
          {
            "name": "tests/test_benchmarks.py::TestYAMLLoadBenchmark::test_load_yaml_10_steps",
            "value": 515.0938596331422,
            "unit": "iter/sec",
            "range": "stddev: 0.000029107863940646048",
            "extra": "mean: 1.9413937504753318 msec\nrounds: 525"
          },
          {
            "name": "tests/test_benchmarks.py::TestConditionEvalBenchmark::test_condition_evaluate_1000",
            "value": 6124.414332679741,
            "unit": "iter/sec",
            "range": "stddev: 0.0000038181731685902865",
            "extra": "mean: 163.28091890583266 usec\nrounds: 6215"
          },
          {
            "name": "tests/test_benchmarks.py::TestCacheBenchmark::test_cache_set_get_1000",
            "value": 49.835709109562046,
            "unit": "iter/sec",
            "range": "stddev: 0.00037402223924067946",
            "extra": "mean: 20.06593300000077 msec\nrounds: 50"
          },
          {
            "name": "tests/test_benchmarks.py::TestTaskStoreBenchmark::test_record_query_100",
            "value": 6.121124335352141,
            "unit": "iter/sec",
            "range": "stddev: 0.16542998392774055",
            "extra": "mean: 163.36867954545005 msec\nrounds: 11"
          },
          {
            "name": "tests/test_benchmarks.py::TestBudgetBenchmark::test_budget_record_usage_500",
            "value": 699.6192681685203,
            "unit": "iter/sec",
            "range": "stddev: 0.00006423486583363647",
            "extra": "mean: 1.4293488551534943 msec\nrounds: 718"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_lifecycle_20",
            "value": 40.074274938902235,
            "unit": "iter/sec",
            "range": "stddev: 0.016160273479003565",
            "extra": "mean: 24.953664202898572 msec\nrounds: 69"
          },
          {
            "name": "tests/test_benchmarks.py::TestSkillLookupBenchmark::test_skill_lookup_100",
            "value": 13956.749041530447,
            "unit": "iter/sec",
            "range": "stddev: 0.000006364113621376412",
            "extra": "mean: 71.64992341872356 usec\nrounds: 14403"
          },
          {
            "name": "tests/test_benchmarks.py::TestSessionControllerBenchmark::test_policy_check_latency",
            "value": 1940185.5762394308,
            "unit": "iter/sec",
            "range": "stddev: 7.803941278262094e-8",
            "extra": "mean: 515.4146140691615 nsec\nrounds: 185220"
          },
          {
            "name": "tests/test_benchmarks.py::TestSessionControllerBenchmark::test_event_log_throughput",
            "value": 7989.826615871235,
            "unit": "iter/sec",
            "range": "stddev: 0.000051828029748450284",
            "extra": "mean: 125.15916152843286 usec\nrounds: 8531"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_save_latency",
            "value": 901.5823566921956,
            "unit": "iter/sec",
            "range": "stddev: 0.003399488464406867",
            "extra": "mean: 1.1091610129427196 msec\nrounds: 1468"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_load_latency",
            "value": 8024.050324833912,
            "unit": "iter/sec",
            "range": "stddev: 0.00000885601006080164",
            "extra": "mean: 124.62534001127402 usec\nrounds: 8985"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_list_recent",
            "value": 7005.3222447403505,
            "unit": "iter/sec",
            "range": "stddev: 0.00000954453454185159",
            "extra": "mean: 142.74860813873445 usec\nrounds: 7569"
          },
          {
            "name": "tests/test_benchmarks.py::TestContextManagerBenchmark::test_finalize_summary_latency",
            "value": 363524.3390283757,
            "unit": "iter/sec",
            "range": "stddev: 3.173305728899684e-7",
            "extra": "mean: 2.750847447168985 usec\nrounds: 188751"
          },
          {
            "name": "tests/test_benchmarks.py::TestResolverBenchmark::test_resolve_50_intents",
            "value": 954.9292983078799,
            "unit": "iter/sec",
            "range": "stddev: 0.00008615490944457447",
            "extra": "mean: 1.0471979462479417 msec\nrounds: 986"
          },
          {
            "name": "tests/test_benchmarks.py::TestStructuralOverlapBenchmark::test_structural_overlaps_1000",
            "value": 379.5732370502922,
            "unit": "iter/sec",
            "range": "stddev: 0.0001189698135273987",
            "extra": "mean: 2.6345376923070662 msec\nrounds: 390"
          },
          {
            "name": "tests/test_benchmarks.py::TestConstraintBenchmark::test_validate_20_constraints",
            "value": 241937.11039181246,
            "unit": "iter/sec",
            "range": "stddev: 4.066323537015915e-7",
            "extra": "mean: 4.1333055453151415 usec\nrounds: 124502"
          },
          {
            "name": "tests/test_benchmarks.py::TestPhiScoringBenchmark::test_phi_score_100_outcomes",
            "value": 109690.07416933008,
            "unit": "iter/sec",
            "range": "stddev: 0.000001037753947759277",
            "extra": "mean: 9.116595166635463 usec\nrounds: 114247"
          },
          {
            "name": "tests/test_benchmarks.py::TestRealisticScenarioBenchmark::test_realistic_25_agents",
            "value": 278.0145080868288,
            "unit": "iter/sec",
            "range": "stddev: 0.00010072233397248763",
            "extra": "mean: 3.596934587628364 msec\nrounds: 291"
          },
          {
            "name": "tests/test_benchmarks.py::TestPublishThroughputBenchmark::test_publish_100_intents",
            "value": 1259.9077980370935,
            "unit": "iter/sec",
            "range": "stddev: 0.00001670633716558001",
            "extra": "mean: 793.7088742191901 usec\nrounds: 1280"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "AreteDriver@gmail.com",
            "name": "James C. Young",
            "username": "AreteDriver"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9eeb3e8d6a2417af2679d47cd0d37bf476773d1",
          "message": "Fix pytest failure node IDs in Test Oracle (#168)",
          "timestamp": "2026-12-08T13:25:00-08:00",
          "tree_id": "db98ac08473c5fa3d8d161f50cd29563b32fe577",
          "url": "https://github.com/Arete-Consortium/animus/commit/f9eeb3e8d6a2417af2679d47cd0d37bf476773d1"
        },
        "date": 1796766211969,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::TestMemorySerdeBenchmark::test_memory_serde_500",
            "value": 342.68721607350847,
            "unit": "iter/sec",
            "range": "stddev: 0.0000552407864089705",
            "extra": "mean: 2.9181129411769304 msec\nrounds: 357"
          },
          {
            "name": "tests/test_benchmarks.py::TestConversationSerdeBenchmark::test_conversation_serde_50msg",
            "value": 749.8353353979941,
            "unit": "iter/sec",
            "range": "stddev: 0.000032352250612758096",
            "extra": "mean: 1.3336261346889244 msec\nrounds: 787"
          },
          {
            "name": "tests/test_benchmarks.py::TestDetectModeBenchmark::test_detect_mode_1000",
            "value": 259.09906812312533,
            "unit": "iter/sec",
            "range": "stddev: 0.0001716684502690387",
            "extra": "mean: 3.8595275824179893 msec\nrounds: 273"
          },
          {
            "name": "tests/test_benchmarks.py::TestEntitySearchBenchmark::test_entity_search_200",
            "value": 2326.3131438350847,
            "unit": "iter/sec",
            "range": "stddev: 0.000011556811634270864",
            "extra": "mean: 429.86474226398957 usec\nrounds: 2456"
          },
          {
            "name": "tests/test_benchmarks.py::TestLocalSearchBenchmark::test_local_search_500",
            "value": 4696.31812512841,
            "unit": "iter/sec",
            "range": "stddev: 0.000011208153206178364",
            "extra": "mean: 212.9327642114656 usec\nrounds: 4996"
          },
          {
            "name": "tests/test_benchmarks.py::TestWorkflowParseBenchmark::test_parse_20_step_workflow",
            "value": 19587.702987040277,
            "unit": "iter/sec",
            "range": "stddev: 0.000008969039559820331",
            "extra": "mean: 51.05243839268062 usec\nrounds: 21426"
          },
          {
            "name": "tests/test_benchmarks.py::TestYAMLLoadBenchmark::test_load_yaml_10_steps",
            "value": 438.1957381963521,
            "unit": "iter/sec",
            "range": "stddev: 0.00008091882959130635",
            "extra": "mean: 2.2820851798241537 msec\nrounds: 456"
          },
          {
            "name": "tests/test_benchmarks.py::TestConditionEvalBenchmark::test_condition_evaluate_1000",
            "value": 6402.695049944867,
            "unit": "iter/sec",
            "range": "stddev: 0.0000058597893686493445",
            "extra": "mean: 156.1842305778113 usec\nrounds: 6835"
          },
          {
            "name": "tests/test_benchmarks.py::TestCacheBenchmark::test_cache_set_get_1000",
            "value": 49.50413373930769,
            "unit": "iter/sec",
            "range": "stddev: 0.0003235415906249201",
            "extra": "mean: 20.200333274511408 msec\nrounds: 51"
          },
          {
            "name": "tests/test_benchmarks.py::TestTaskStoreBenchmark::test_record_query_100",
            "value": 8.32138030156878,
            "unit": "iter/sec",
            "range": "stddev: 0.009648058297838193",
            "extra": "mean: 120.17237089999071 msec\nrounds: 10"
          },
          {
            "name": "tests/test_benchmarks.py::TestBudgetBenchmark::test_budget_record_usage_500",
            "value": 680.521615978934,
            "unit": "iter/sec",
            "range": "stddev: 0.00004999015740094671",
            "extra": "mean: 1.4694610377092792 msec\nrounds: 716"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_lifecycle_20",
            "value": 36.754335478164215,
            "unit": "iter/sec",
            "range": "stddev: 0.0053851401193237645",
            "extra": "mean: 27.207674604649046 msec\nrounds: 43"
          },
          {
            "name": "tests/test_benchmarks.py::TestSkillLookupBenchmark::test_skill_lookup_100",
            "value": 11773.17946525832,
            "unit": "iter/sec",
            "range": "stddev: 0.000004901416410506997",
            "extra": "mean: 84.93882242693381 usec\nrounds: 12485"
          },
          {
            "name": "tests/test_benchmarks.py::TestSessionControllerBenchmark::test_policy_check_latency",
            "value": 1683310.4608094767,
            "unit": "iter/sec",
            "range": "stddev: 8.328992377587381e-8",
            "extra": "mean: 594.0674779143926 nsec\nrounds: 178285"
          },
          {
            "name": "tests/test_benchmarks.py::TestSessionControllerBenchmark::test_event_log_throughput",
            "value": 7389.689784906089,
            "unit": "iter/sec",
            "range": "stddev: 0.000007340205452289129",
            "extra": "mean: 135.3236778683949 usec\nrounds: 7975"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_save_latency",
            "value": 765.0254573937459,
            "unit": "iter/sec",
            "range": "stddev: 0.0011286908806090242",
            "extra": "mean: 1.307146043749648 msec\nrounds: 960"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_load_latency",
            "value": 9883.774351139715,
            "unit": "iter/sec",
            "range": "stddev: 0.000008395337014774174",
            "extra": "mean: 101.17592373855523 usec\nrounds: 11395"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_list_recent",
            "value": 8043.28155164055,
            "unit": "iter/sec",
            "range": "stddev: 0.000008440475120215588",
            "extra": "mean: 124.32736484228066 usec\nrounds: 8823"
          },
          {
            "name": "tests/test_benchmarks.py::TestContextManagerBenchmark::test_finalize_summary_latency",
            "value": 303894.13576202135,
            "unit": "iter/sec",
            "range": "stddev: 4.573261242645168e-7",
            "extra": "mean: 3.290619601765192 usec\nrounds: 162761"
          },
          {
            "name": "tests/test_benchmarks.py::TestResolverBenchmark::test_resolve_50_intents",
            "value": 807.5772851058996,
            "unit": "iter/sec",
            "range": "stddev: 0.0000312326152016216",
            "extra": "mean: 1.238271579009144 msec\nrounds: 848"
          },
          {
            "name": "tests/test_benchmarks.py::TestStructuralOverlapBenchmark::test_structural_overlaps_1000",
            "value": 334.82578205394697,
            "unit": "iter/sec",
            "range": "stddev: 0.000053385965323754354",
            "extra": "mean: 2.986627833333577 msec\nrounds: 348"
          },
          {
            "name": "tests/test_benchmarks.py::TestConstraintBenchmark::test_validate_20_constraints",
            "value": 203468.0027769425,
            "unit": "iter/sec",
            "range": "stddev: 5.727208819725608e-7",
            "extra": "mean: 4.914777686672817 usec\nrounds: 109746"
          },
          {
            "name": "tests/test_benchmarks.py::TestPhiScoringBenchmark::test_phi_score_100_outcomes",
            "value": 108194.64054618563,
            "unit": "iter/sec",
            "range": "stddev: 0.0000015223090223097762",
            "extra": "mean: 9.242601989819676 usec\nrounds: 117399"
          },
          {
            "name": "tests/test_benchmarks.py::TestRealisticScenarioBenchmark::test_realistic_25_agents",
            "value": 236.634572219067,
            "unit": "iter/sec",
            "range": "stddev: 0.00008039578590805087",
            "extra": "mean: 4.225925191836462 msec\nrounds: 245"
          },
          {
            "name": "tests/test_benchmarks.py::TestPublishThroughputBenchmark::test_publish_100_intents",
            "value": 1131.911954015746,
            "unit": "iter/sec",
            "range": "stddev: 0.00004022709224089935",
            "extra": "mean: 883.4609409788856 usec\nrounds: 1186"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "AreteDriver@gmail.com",
            "name": "James C. Young",
            "username": "AreteDriver"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0b7cbfcfe6714b8cf73571c46175a892b99b4d84",
          "message": "Preserve decorators in unsplit Python class chunks (#169)",
          "timestamp": "2026-12-08T22:26:46-08:00",
          "tree_id": "ba2c06ed6bff901de5846771655f655b18e6d699",
          "url": "https://github.com/Arete-Consortium/animus/commit/0b7cbfcfe6714b8cf73571c46175a892b99b4d84"
        },
        "date": 1796798804614,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::TestMemorySerdeBenchmark::test_memory_serde_500",
            "value": 297.2683521163675,
            "unit": "iter/sec",
            "range": "stddev: 0.0002878174387718212",
            "extra": "mean: 3.363963882736309 msec\nrounds: 307"
          },
          {
            "name": "tests/test_benchmarks.py::TestConversationSerdeBenchmark::test_conversation_serde_50msg",
            "value": 652.5119705607455,
            "unit": "iter/sec",
            "range": "stddev: 0.00004581010492045867",
            "extra": "mean: 1.5325389343288764 msec\nrounds: 670"
          },
          {
            "name": "tests/test_benchmarks.py::TestDetectModeBenchmark::test_detect_mode_1000",
            "value": 210.3478928527493,
            "unit": "iter/sec",
            "range": "stddev: 0.0005753786537471965",
            "extra": "mean: 4.75402908219306 msec\nrounds: 219"
          },
          {
            "name": "tests/test_benchmarks.py::TestEntitySearchBenchmark::test_entity_search_200",
            "value": 1899.8293593585129,
            "unit": "iter/sec",
            "range": "stddev: 0.000036327831345203324",
            "extra": "mean: 526.3630625950823 usec\nrounds: 1981"
          },
          {
            "name": "tests/test_benchmarks.py::TestLocalSearchBenchmark::test_local_search_500",
            "value": 3568.8734078915454,
            "unit": "iter/sec",
            "range": "stddev: 0.00001854998529085732",
            "extra": "mean: 280.2004682454652 usec\nrounds: 3716"
          },
          {
            "name": "tests/test_benchmarks.py::TestWorkflowParseBenchmark::test_parse_20_step_workflow",
            "value": 17203.394713970873,
            "unit": "iter/sec",
            "range": "stddev: 0.0000036492797963577117",
            "extra": "mean: 58.12806231713677 usec\nrounds: 17780"
          },
          {
            "name": "tests/test_benchmarks.py::TestYAMLLoadBenchmark::test_load_yaml_10_steps",
            "value": 336.60932946542835,
            "unit": "iter/sec",
            "range": "stddev: 0.00006646413860347592",
            "extra": "mean: 2.970802982757807 msec\nrounds: 348"
          },
          {
            "name": "tests/test_benchmarks.py::TestConditionEvalBenchmark::test_condition_evaluate_1000",
            "value": 4772.623299265268,
            "unit": "iter/sec",
            "range": "stddev: 0.00001550606312275255",
            "extra": "mean: 209.52837408180682 usec\nrounds: 5039"
          },
          {
            "name": "tests/test_benchmarks.py::TestCacheBenchmark::test_cache_set_get_1000",
            "value": 35.91169064858238,
            "unit": "iter/sec",
            "range": "stddev: 0.0010976793750311707",
            "extra": "mean: 27.84608527027048 msec\nrounds: 37"
          },
          {
            "name": "tests/test_benchmarks.py::TestTaskStoreBenchmark::test_record_query_100",
            "value": 11.255166202183187,
            "unit": "iter/sec",
            "range": "stddev: 0.004174898413983135",
            "extra": "mean: 88.84808825000097 msec\nrounds: 12"
          },
          {
            "name": "tests/test_benchmarks.py::TestBudgetBenchmark::test_budget_record_usage_500",
            "value": 541.7126223586758,
            "unit": "iter/sec",
            "range": "stddev: 0.000043302179092121084",
            "extra": "mean: 1.845997229390541 msec\nrounds: 558"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_lifecycle_20",
            "value": 50.20916945216731,
            "unit": "iter/sec",
            "range": "stddev: 0.0018971364952057412",
            "extra": "mean: 19.91668077586243 msec\nrounds: 58"
          },
          {
            "name": "tests/test_benchmarks.py::TestSkillLookupBenchmark::test_skill_lookup_100",
            "value": 9309.650757600011,
            "unit": "iter/sec",
            "range": "stddev: 0.00000526657947555085",
            "extra": "mean: 107.41541503945695 usec\nrounds: 9628"
          },
          {
            "name": "tests/test_benchmarks.py::TestSessionControllerBenchmark::test_policy_check_latency",
            "value": 1415566.3060897067,
            "unit": "iter/sec",
            "range": "stddev: 1.0792325075777169e-7",
            "extra": "mean: 706.4310556828332 nsec\nrounds: 147667"
          },
          {
            "name": "tests/test_benchmarks.py::TestSessionControllerBenchmark::test_event_log_throughput",
            "value": 5946.326914897966,
            "unit": "iter/sec",
            "range": "stddev: 0.000020870882438578662",
            "extra": "mean: 168.17104311816317 usec\nrounds: 6401"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_save_latency",
            "value": 1122.6581526865768,
            "unit": "iter/sec",
            "range": "stddev: 0.0001265048978287731",
            "extra": "mean: 890.7430971814085 usec\nrounds: 1348"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_load_latency",
            "value": 5676.29535611647,
            "unit": "iter/sec",
            "range": "stddev: 0.000015372895306020782",
            "extra": "mean: 176.1712414986394 usec\nrounds: 6352"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_list_recent",
            "value": 5095.895755687314,
            "unit": "iter/sec",
            "range": "stddev: 0.000011180873730184636",
            "extra": "mean: 196.23635332099218 usec\nrounds: 5420"
          },
          {
            "name": "tests/test_benchmarks.py::TestContextManagerBenchmark::test_finalize_summary_latency",
            "value": 264248.7908411601,
            "unit": "iter/sec",
            "range": "stddev: 5.967493535088544e-7",
            "extra": "mean: 3.784312491333592 usec\nrounds: 136743"
          },
          {
            "name": "tests/test_benchmarks.py::TestResolverBenchmark::test_resolve_50_intents",
            "value": 705.18266638,
            "unit": "iter/sec",
            "range": "stddev: 0.00003469358187543133",
            "extra": "mean: 1.4180722920111206 msec\nrounds: 726"
          },
          {
            "name": "tests/test_benchmarks.py::TestStructuralOverlapBenchmark::test_structural_overlaps_1000",
            "value": 287.02282443303665,
            "unit": "iter/sec",
            "range": "stddev: 0.00007347188016418892",
            "extra": "mean: 3.4840434797313593 msec\nrounds: 296"
          },
          {
            "name": "tests/test_benchmarks.py::TestConstraintBenchmark::test_validate_20_constraints",
            "value": 182823.98728846895,
            "unit": "iter/sec",
            "range": "stddev: 7.780412767148663e-7",
            "extra": "mean: 5.469741770931564 usec\nrounds: 189754"
          },
          {
            "name": "tests/test_benchmarks.py::TestPhiScoringBenchmark::test_phi_score_100_outcomes",
            "value": 87879.05248516418,
            "unit": "iter/sec",
            "range": "stddev: 0.0000010903462890923023",
            "extra": "mean: 11.379276081394037 usec\nrounds: 91828"
          },
          {
            "name": "tests/test_benchmarks.py::TestRealisticScenarioBenchmark::test_realistic_25_agents",
            "value": 197.2369427980996,
            "unit": "iter/sec",
            "range": "stddev: 0.0001011647269566177",
            "extra": "mean: 5.0700441094528825 msec\nrounds: 201"
          },
          {
            "name": "tests/test_benchmarks.py::TestPublishThroughputBenchmark::test_publish_100_intents",
            "value": 893.5495974820976,
            "unit": "iter/sec",
            "range": "stddev: 0.00006209877678164973",
            "extra": "mean: 1.1191320580501243 msec\nrounds: 913"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "AreteDriver@gmail.com",
            "name": "James C. Young",
            "username": "AreteDriver"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d2f1f82236e946e84c10e03f3703ccbed6e6ef72",
          "message": "Fix Test Oracle flaky rerun detection (#170)\n\n* Recognize pytest flaky reruns by full node ID\n\n* Apply Ruff formatting to Test Oracle parser",
          "timestamp": "2026-12-08T23:26:46-08:00",
          "tree_id": "ffa5a7f8def326a7db26431d40bc3bb745d17c7d",
          "url": "https://github.com/Arete-Consortium/animus/commit/d2f1f82236e946e84c10e03f3703ccbed6e6ef72"
        },
        "date": 1796802343677,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::TestMemorySerdeBenchmark::test_memory_serde_500",
            "value": 305.8113554552364,
            "unit": "iter/sec",
            "range": "stddev: 0.000023152283861240263",
            "extra": "mean: 3.269989757284786 msec\nrounds: 309"
          },
          {
            "name": "tests/test_benchmarks.py::TestConversationSerdeBenchmark::test_conversation_serde_50msg",
            "value": 656.9246285313432,
            "unit": "iter/sec",
            "range": "stddev: 0.00005879283417876721",
            "extra": "mean: 1.5222446481199146 msec\nrounds: 665"
          },
          {
            "name": "tests/test_benchmarks.py::TestDetectModeBenchmark::test_detect_mode_1000",
            "value": 210.84801094523675,
            "unit": "iter/sec",
            "range": "stddev: 0.00004775595385972786",
            "extra": "mean: 4.742752827105059 msec\nrounds: 214"
          },
          {
            "name": "tests/test_benchmarks.py::TestEntitySearchBenchmark::test_entity_search_200",
            "value": 1957.1472983473025,
            "unit": "iter/sec",
            "range": "stddev: 0.000016654765348236928",
            "extra": "mean: 510.9477456522778 usec\nrounds: 2013"
          },
          {
            "name": "tests/test_benchmarks.py::TestLocalSearchBenchmark::test_local_search_500",
            "value": 3559.6383772892564,
            "unit": "iter/sec",
            "range": "stddev: 0.0000070179700680882",
            "extra": "mean: 280.9274128462235 usec\nrounds: 3643"
          },
          {
            "name": "tests/test_benchmarks.py::TestWorkflowParseBenchmark::test_parse_20_step_workflow",
            "value": 17824.367382216147,
            "unit": "iter/sec",
            "range": "stddev: 0.0000033394755580881825",
            "extra": "mean: 56.102972888548464 usec\nrounds: 18664"
          },
          {
            "name": "tests/test_benchmarks.py::TestYAMLLoadBenchmark::test_load_yaml_10_steps",
            "value": 339.82230248363123,
            "unit": "iter/sec",
            "range": "stddev: 0.000250121928175495",
            "extra": "mean: 2.9427144501446274 msec\nrounds: 351"
          },
          {
            "name": "tests/test_benchmarks.py::TestConditionEvalBenchmark::test_condition_evaluate_1000",
            "value": 5015.03644022578,
            "unit": "iter/sec",
            "range": "stddev: 0.000006534513575367327",
            "extra": "mean: 199.40034572410391 usec\nrounds: 5192"
          },
          {
            "name": "tests/test_benchmarks.py::TestCacheBenchmark::test_cache_set_get_1000",
            "value": 35.4507871990084,
            "unit": "iter/sec",
            "range": "stddev: 0.0021879158779174643",
            "extra": "mean: 28.20811832432232 msec\nrounds: 37"
          },
          {
            "name": "tests/test_benchmarks.py::TestTaskStoreBenchmark::test_record_query_100",
            "value": 11.447772275487928,
            "unit": "iter/sec",
            "range": "stddev: 0.005862670184707349",
            "extra": "mean: 87.35324008333123 msec\nrounds: 12"
          },
          {
            "name": "tests/test_benchmarks.py::TestBudgetBenchmark::test_budget_record_usage_500",
            "value": 551.4557530869699,
            "unit": "iter/sec",
            "range": "stddev: 0.00013509086869226044",
            "extra": "mean: 1.8133821152506688 msec\nrounds: 564"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_lifecycle_20",
            "value": 49.12018590738218,
            "unit": "iter/sec",
            "range": "stddev: 0.0033338738336967785",
            "extra": "mean: 20.358229137925797 msec\nrounds: 58"
          },
          {
            "name": "tests/test_benchmarks.py::TestSkillLookupBenchmark::test_skill_lookup_100",
            "value": 9157.242441510562,
            "unit": "iter/sec",
            "range": "stddev: 0.000004061262920965228",
            "extra": "mean: 109.20318058490126 usec\nrounds: 9220"
          },
          {
            "name": "tests/test_benchmarks.py::TestSessionControllerBenchmark::test_policy_check_latency",
            "value": 1447676.4109947903,
            "unit": "iter/sec",
            "range": "stddev: 9.792903223250976e-8",
            "extra": "mean: 690.7621015340277 nsec\nrounds: 149634"
          },
          {
            "name": "tests/test_benchmarks.py::TestSessionControllerBenchmark::test_event_log_throughput",
            "value": 6002.048286257245,
            "unit": "iter/sec",
            "range": "stddev: 0.00005556519179548562",
            "extra": "mean: 166.6097892430618 usec\nrounds: 6377"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_save_latency",
            "value": 1034.5158803716215,
            "unit": "iter/sec",
            "range": "stddev: 0.000711742655410875",
            "extra": "mean: 966.635717221448 usec\nrounds: 1411"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_load_latency",
            "value": 5760.248598005161,
            "unit": "iter/sec",
            "range": "stddev: 0.000012597113479719531",
            "extra": "mean: 173.6036184872839 usec\nrounds: 6372"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_list_recent",
            "value": 5136.521708724694,
            "unit": "iter/sec",
            "range": "stddev: 0.00001194224643305115",
            "extra": "mean: 194.68427404900075 usec\nrounds: 5437"
          },
          {
            "name": "tests/test_benchmarks.py::TestContextManagerBenchmark::test_finalize_summary_latency",
            "value": 255194.84194559883,
            "unit": "iter/sec",
            "range": "stddev: 5.388548564666221e-7",
            "extra": "mean: 3.9185744992964047 usec\nrounds: 134518"
          },
          {
            "name": "tests/test_benchmarks.py::TestResolverBenchmark::test_resolve_50_intents",
            "value": 688.9704525362447,
            "unit": "iter/sec",
            "range": "stddev: 0.000017265698046951064",
            "extra": "mean: 1.4514410542843896 msec\nrounds: 700"
          },
          {
            "name": "tests/test_benchmarks.py::TestStructuralOverlapBenchmark::test_structural_overlaps_1000",
            "value": 281.38509465693227,
            "unit": "iter/sec",
            "range": "stddev: 0.00011460773525584569",
            "extra": "mean: 3.5538485121936207 msec\nrounds: 287"
          },
          {
            "name": "tests/test_benchmarks.py::TestConstraintBenchmark::test_validate_20_constraints",
            "value": 179751.5536818541,
            "unit": "iter/sec",
            "range": "stddev: 8.241058250280708e-7",
            "extra": "mean: 5.563234250369375 usec\nrounds: 188324"
          },
          {
            "name": "tests/test_benchmarks.py::TestPhiScoringBenchmark::test_phi_score_100_outcomes",
            "value": 88321.179176315,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011335511102206059",
            "extra": "mean: 11.322312601869895 usec\nrounds: 90572"
          },
          {
            "name": "tests/test_benchmarks.py::TestRealisticScenarioBenchmark::test_realistic_25_agents",
            "value": 199.30213049879947,
            "unit": "iter/sec",
            "range": "stddev: 0.0000659563860722114",
            "extra": "mean: 5.017507828427473 msec\nrounds: 204"
          },
          {
            "name": "tests/test_benchmarks.py::TestPublishThroughputBenchmark::test_publish_100_intents",
            "value": 909.8410909759473,
            "unit": "iter/sec",
            "range": "stddev: 0.000012397410278001888",
            "extra": "mean: 1.0990930283521743 msec\nrounds: 917"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "AreteDriver@gmail.com",
            "name": "James C. Young",
            "username": "AreteDriver"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bdb52aeccd0c5e10337edae2c503c687d16ba2e2",
          "message": "test(bootstrap): isolate test homes and repair memory benchmarks (#173)",
          "timestamp": "2026-12-10T22:20:46-08:00",
          "tree_id": "29fed01a6cb3e4d120f4a84544d809d493955537",
          "url": "https://github.com/AreteDriver/arete-mind/commit/bdb52aeccd0c5e10337edae2c503c687d16ba2e2"
        },
        "date": 1796971156861,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/test_benchmarks.py::TestMemorySerdeBenchmark::test_memory_serde_500",
            "value": 305.7313439600506,
            "unit": "iter/sec",
            "range": "stddev: 0.00003213031525188045",
            "extra": "mean: 3.2708455307437116 msec\nrounds: 309"
          },
          {
            "name": "tests/test_benchmarks.py::TestConversationSerdeBenchmark::test_conversation_serde_50msg",
            "value": 653.3678917708926,
            "unit": "iter/sec",
            "range": "stddev: 0.00005474374232443763",
            "extra": "mean: 1.5305312865766842 msec\nrounds: 663"
          },
          {
            "name": "tests/test_benchmarks.py::TestDetectModeBenchmark::test_detect_mode_1000",
            "value": 213.18134148748,
            "unit": "iter/sec",
            "range": "stddev: 0.00018317280295648966",
            "extra": "mean: 4.6908420456615305 msec\nrounds: 219"
          },
          {
            "name": "tests/test_benchmarks.py::TestEntitySearchBenchmark::test_entity_search_200",
            "value": 1887.1691482654028,
            "unit": "iter/sec",
            "range": "stddev: 0.00004346665676445045",
            "extra": "mean: 529.8942073735961 usec\nrounds: 1953"
          },
          {
            "name": "tests/test_benchmarks.py::TestLocalSearchBenchmark::test_local_search_500",
            "value": 3633.856936838044,
            "unit": "iter/sec",
            "range": "stddev: 0.000027591263931623787",
            "extra": "mean: 275.18969991981515 usec\nrounds: 3749"
          },
          {
            "name": "tests/test_benchmarks.py::TestWorkflowParseBenchmark::test_parse_20_step_workflow",
            "value": 17851.584176562446,
            "unit": "iter/sec",
            "range": "stddev: 0.0000037182597684556984",
            "extra": "mean: 56.017437450336296 usec\nrounds: 17698"
          },
          {
            "name": "tests/test_benchmarks.py::TestYAMLLoadBenchmark::test_load_yaml_10_steps",
            "value": 345.9617245206609,
            "unit": "iter/sec",
            "range": "stddev: 0.00003663387649129374",
            "extra": "mean: 2.890493164772856 msec\nrounds: 352"
          },
          {
            "name": "tests/test_benchmarks.py::TestConditionEvalBenchmark::test_condition_evaluate_1000",
            "value": 4977.108435689599,
            "unit": "iter/sec",
            "range": "stddev: 0.000011141520831350601",
            "extra": "mean: 200.91987404358127 usec\nrounds: 5097"
          },
          {
            "name": "tests/test_benchmarks.py::TestCacheBenchmark::test_cache_set_get_1000",
            "value": 37.006268633055846,
            "unit": "iter/sec",
            "range": "stddev: 0.0001233319412457452",
            "extra": "mean: 27.02244881578658 msec\nrounds: 38"
          },
          {
            "name": "tests/test_benchmarks.py::TestTaskStoreBenchmark::test_record_query_100",
            "value": 11.571674268655517,
            "unit": "iter/sec",
            "range": "stddev: 0.0032170636890944677",
            "extra": "mean: 86.4179181666671 msec\nrounds: 12"
          },
          {
            "name": "tests/test_benchmarks.py::TestBudgetBenchmark::test_budget_record_usage_500",
            "value": 542.6677458737398,
            "unit": "iter/sec",
            "range": "stddev: 0.00007184076077777177",
            "extra": "mean: 1.8427481780585973 msec\nrounds: 556"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_lifecycle_20",
            "value": 52.38788285617803,
            "unit": "iter/sec",
            "range": "stddev: 0.0017801006062577874",
            "extra": "mean: 19.088383524589627 msec\nrounds: 61"
          },
          {
            "name": "tests/test_benchmarks.py::TestSkillLookupBenchmark::test_skill_lookup_100",
            "value": 9165.230443874743,
            "unit": "iter/sec",
            "range": "stddev: 0.000007355110890689651",
            "extra": "mean: 109.10800400750584 usec\nrounds: 9482"
          },
          {
            "name": "tests/test_benchmarks.py::TestSessionControllerBenchmark::test_policy_check_latency",
            "value": 1410073.9862764429,
            "unit": "iter/sec",
            "range": "stddev: 9.889627974633058e-8",
            "extra": "mean: 709.1826455437861 nsec\nrounds: 148302"
          },
          {
            "name": "tests/test_benchmarks.py::TestSessionControllerBenchmark::test_event_log_throughput",
            "value": 5999.7325622152675,
            "unit": "iter/sec",
            "range": "stddev: 0.000033050483451951605",
            "extra": "mean: 166.67409582515995 usec\nrounds: 6324"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_save_latency",
            "value": 1101.573016548418,
            "unit": "iter/sec",
            "range": "stddev: 0.0003239657484109803",
            "extra": "mean: 907.7927517989874 usec\nrounds: 1390"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_load_latency",
            "value": 5854.649736178782,
            "unit": "iter/sec",
            "range": "stddev: 0.000013537263952379928",
            "extra": "mean: 170.80441103427665 usec\nrounds: 6362"
          },
          {
            "name": "tests/test_benchmarks.py::TestCheckpointBenchmark::test_checkpoint_list_recent",
            "value": 5146.573108835173,
            "unit": "iter/sec",
            "range": "stddev: 0.00001175553588450584",
            "extra": "mean: 194.30405025885867 usec\nrounds: 5412"
          },
          {
            "name": "tests/test_benchmarks.py::TestContextManagerBenchmark::test_finalize_summary_latency",
            "value": 265169.64136445225,
            "unit": "iter/sec",
            "range": "stddev: 5.755064299109379e-7",
            "extra": "mean: 3.771170767718422 usec\nrounds: 136185"
          },
          {
            "name": "tests/test_benchmarks.py::TestResolverBenchmark::test_resolve_50_intents",
            "value": 709.9997491109177,
            "unit": "iter/sec",
            "range": "stddev: 0.00003714668468748569",
            "extra": "mean: 1.4084512019225768 msec\nrounds: 728"
          },
          {
            "name": "tests/test_benchmarks.py::TestStructuralOverlapBenchmark::test_structural_overlaps_1000",
            "value": 290.423978190723,
            "unit": "iter/sec",
            "range": "stddev: 0.000060888776727105476",
            "extra": "mean: 3.443241863945871 msec\nrounds: 294"
          },
          {
            "name": "tests/test_benchmarks.py::TestConstraintBenchmark::test_validate_20_constraints",
            "value": 185238.15896685864,
            "unit": "iter/sec",
            "range": "stddev: 8.684436609202364e-7",
            "extra": "mean: 5.398455726278904 usec\nrounds: 191242"
          },
          {
            "name": "tests/test_benchmarks.py::TestPhiScoringBenchmark::test_phi_score_100_outcomes",
            "value": 89048.75713028225,
            "unit": "iter/sec",
            "range": "stddev: 0.0000011073715280899026",
            "extra": "mean: 11.229803000360308 usec\nrounds: 93188"
          },
          {
            "name": "tests/test_benchmarks.py::TestRealisticScenarioBenchmark::test_realistic_25_agents",
            "value": 197.75166529455063,
            "unit": "iter/sec",
            "range": "stddev: 0.00006306179435634643",
            "extra": "mean: 5.056847427861112 msec\nrounds: 201"
          },
          {
            "name": "tests/test_benchmarks.py::TestPublishThroughputBenchmark::test_publish_100_intents",
            "value": 906.2941030228529,
            "unit": "iter/sec",
            "range": "stddev: 0.000016228820787804657",
            "extra": "mean: 1.1033945787185424 msec\nrounds: 921"
          }
        ]
      }
    ]
  }
}