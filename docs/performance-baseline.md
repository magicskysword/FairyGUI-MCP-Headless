# FairyGUI-unity 性能基线

本文件记录软性能预算。运行语料检查和性能基准前，请将环境变量
`FAIRYGUI_UNITY_PROJECT` 设为官方 FairyGUI-unity 示例的 `UIProject` 目录。
目录中的工程文件为 `FairyGUI-Unity-Examples.fairy`。

```sh
pnpm test:corpus
pnpm benchmark:corpus
```

基准脚本以只读方式打开原始语料，在临时副本上执行基础 patch，并比较运行前后的
源文件摘要。可用 `FAIRYGUI_BENCHMARK_ITERATIONS` 调整热态采样次数。

`pnpm benchmark:native` 直接使用随包提供的示例工程，运行 Gallery 和 Row 的原生预览验收。
报告和预览帧保存在 `.test-results/` 下的独立目录中。

## 2026-07-24 Windows 基线

- 系统：Windows `10.0.26200` x64
- Node.js：`v24.12.0`
- CPU：13th Gen Intel(R) Core(TM) i7-13700KF
- 语料：30 个包、205 个组件
- 源摘要：`95fc2bfad6405aa5c6231422ba5955ea518d60521dd33c26177b43cced73fe13`
- 基础目标：包 `33vzljm4`、组件 `v0400`、节点 `n0_v040`

| 指标 | 样本 | p50 | p95 | 软预算 | 结果 |
|---|---:|---:|---:|---:|---|
| 冷启动打开工程 | 1 | 298.43 ms | 298.43 ms | 10,000 ms | 达标 |
| 普通完整组件查询 | 10 | 66.19 ms | 75.74 ms | 500 ms | 达标 |
| 基础 DOM patch | 10 | 1,037.16 ms | 1,481.40 ms | 3,000 ms | 达标 |
| ≤800×600 热渲染 | 10 | 249.61 ms | 251.15 ms | 3,000 ms | 达标 |
| 浏览器恢复重渲染 | 1 | 415.90 ms | 415.90 ms | 10,000 ms | 达标 |

冷启动和浏览器恢复属于一次性事件，因此本次各记录一个样本；表中的 p95
等于该样本值。热查询、patch 与渲染各采样 10 次。
