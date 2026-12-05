window.BENCHMARK_DATA = {
  "lastUpdate": 1796438603098,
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
      }
    ]
  }
}