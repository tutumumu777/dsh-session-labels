<div align="center">

# dsh-session-labels

**中文** · [English](README.en.md)

</div>

给 DSH 会话贴彩色标签的插件。标签名称、颜色和会话关联保存在本机 Host 的 SQLite 中，不修改会话内容；零 npm 依赖，不访问外部网络、不发送遥测。

## 功能

- **打标签**：会话行悬浮时出现「标签」按钮；也可以右键会话 →「标签」打开原生二级菜单。选标签或清除后菜单保持打开，可以连续勾选、取消；「新建标签」会打开新建对话框。
- **筛选**：视图选项 →「按标签筛选」，可选全部、未打标签、任意一个、同时包含；与工作区、搜索、归档筛选一起生效。
- **标题显示**：设置页可在「字体色彩」和「标签符号」之间切换。
- **标签管理**：设置 →「会话标签」里可以新建、改名、改色、删除、调整顺序，也可以清理某个标签在已删除／已归档会话上的关联（不会删除会话）。
- **新会话默认标签**：自动给新建的普通会话打一个默认标签；首次安装预置 P0–P5（默认打 P3）。已有标签库不会被补写或改写。
- **单标签 / 多标签**：默认单标签（选新标签会替换旧标签），可在设置里打开「允许多选标签」，让一个会话同时带多个标签。
- **恢复初始配置**：设置页底部「恢复初始配置」需要两次确认，会清除本插件的标签、会话关联和所有设置，回到首次安装状态；不会删除会话，操作不可撤销。
- **界面语言**：设置页、菜单、弹窗和提示跟随 DSH 的语言设置，目前提供中文和英文（其他语言回退英文）。本 README 也有 [English](README.en.md) 版本，顶部可切换。

### 界面预览

**1 / 3 · 设置页**

![设置页](docs/settings.png)

**2 / 3 · 悬浮按钮和标签菜单**

![悬浮按钮和标签菜单](docs/hover-action.png)

**3 / 3 · 右键二级菜单**

![右键二级菜单](docs/context-menu.png)

## 安装

需要 DSH **0.2.2-rc.1** 或更新版本、Node.js **24.9+**（使用内置 `node:sqlite`）。

在 DSH 的「插件 → 添加插件」里填包名：

```text
@tutumumu777/dsh-session-labels
```

或者用命令行（Web profile 把 `desktop` 换成 `web`）：

```sh
dsh plugin --profile desktop add @tutumumu777/dsh-session-labels
```

装完重启 DSH。如果之前装过旧的 `dsh-session-labels`（不带作用域）或本地 link 的版本，先卸载旧包再装这个包，不要两个同时装；原有标签数据库会自动沿用。

也可以用 Git 安装（会跟随 `main`）：

```text
git+https://github.com/tutumumu777/dsh-session-labels.git#main
```

### 升级和备份

- 安装 npm 包后可在插件详情页检查并更新到新版本。
- 标签数据保存在 `$DSH_HOME/session-labels/labels.sqlite`；Windows 默认是 `%USERPROFILE%\.dsh\session-labels\labels.sqlite`。升级前可关闭 DSH 后备份该文件。
- 想要新版的预置标签（P0–P5、默认 P3、字体色彩），需要备份并删除旧数据库后重启 DSH；已有数据库不会自动补写。
- 删除标签只删除标签及其关联，不删除会话。

## 兼容性

- 插件使用 DSH 的侧栏、右键菜单和设置扩展点；右键「标签」子菜单的连续操作依赖 DSH 当前版本的菜单结构，已在 Linux 桌面（DSH 0.3.0-rc.3）验证。
- 视图选项里的「按标签筛选」通过识别原生归档筛选菜单加入；如果 DSH 改动了菜单结构，该入口可能隐藏，但右键打标和设置管理仍可用。
- 跨平台单元测试已覆盖；Windows 桌面实机尚未验证。

## 开发与测试

```sh
node --test
```

本地 link 安装开发版本：

```sh
dsh plugin --profile desktop add "link:$PWD"
```

## 许可与来源

MIT，许可证见 [LICENSE](LICENSE)。

本插件源自 [fujingzhai/youxia-dsh-plugins](https://github.com/fujingzhai/youxia-dsh-plugins) 中的 `dsh-session-labels`（作者：游夏 / youxia），本仓库独立维护，新增功能与上游不保证同步。
