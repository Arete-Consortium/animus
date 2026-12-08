window.BENCHMARK_DATA = {
  "lastUpdate": 1796766213513,
  "repoUrl": "https://github.com/Arete-Consortium/animus",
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
      }
    ]
  }
}