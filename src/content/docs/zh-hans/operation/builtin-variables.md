---
title: 内置变量
description: 在对话框中使用动态变量来显示系统信息
translationSynced: 2026-11-25T05:45:53+00:00
---

## 内置变量

swiftDialog现在包含了一些内置变量，这些变量将自动填充主机特定的信息。请将这些变量包含在您的文本字符串中，例如：`{variablename}`。

包含的变量有：

| 变量 | 说明 |
| --- | --- |
| `{computername}` | 计算机的主机名 |
| `{computermodel}` | 计算机型号，例如 "Mac mini (2023)" |
| `{serialnumber}` | 序列号 |
| `{username}` | 当前用户名，例如 `johndoe` |
| `{userfullname}` | 全名，例如 `John Doe` |
| `{osversion}` | macOS 版本，例如 `14.4.1` |
| `{osname}` | macOS 名称，例如 `Sonoma` |

同样，可以通过这种方式访问任何环境变量。

```bash
dialog --icon computer --title "{computermodel}" --message "Running {osname} {osversion}" --style centred
```

<img width="350" src="https://github.com/swiftDialog/swiftDialog/assets/3598965/84c41296-8571-4a7b-b9a0-54359465561f">