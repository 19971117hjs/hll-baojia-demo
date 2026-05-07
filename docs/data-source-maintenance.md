# Excel 数据源维护说明

这个小程序的报价数据不是运行时直接读取 Excel，而是先把 Excel 转成前端可直接引用的静态文件：

- 源数据文件：你维护的 `.xls` 报价单
- 生成脚本：[scripts/generate_quote_data.py](/Users/jsh/WeChatProjects/miniprogram-1/scripts/generate_quote_data.py)
- 生成结果：[data/knife-quotes.js](/Users/jsh/WeChatProjects/miniprogram-1/data/knife-quotes.js)

## 当前数据结构

Excel 读取的是 `报价单` sheet，默认按下面 7 列解析：

1. 行号
2. 物品编码
3. 物品名称
4. 物品规格
5. 单位
6. 报价单价
7. 备注

脚本默认认为：

- 第 3 行是表头，也就是 `header-row=2`
- 从第 4 行开始是正式数据
- 当前文件格式是旧版 Excel：`.xls`

## 更新步骤

### 1. 替换或拿到新的 Excel 文件

例如你拿到新的报价单：

`/Users/jsh/Desktop/副本26年度刀具合约询价单(1).xls`

只要列结构不变，就可以直接重新生成数据。

### 2. 安装一次依赖

脚本依赖 `xlrd` 读取 `.xls` 文件。如果本机还没装：

```bash
python3 -m pip install xlrd
```

如果你不想装到全局，也可以装到临时目录后再执行脚本：

```bash
python3 -m pip install --target /tmp/codex_xlrd xlrd
PYTHONPATH=/tmp/codex_xlrd python3 scripts/generate_quote_data.py "/你的Excel路径.xls"
```

### 3. 运行生成脚本

在项目根目录执行：

```bash
python3 scripts/generate_quote_data.py "/Users/jsh/Desktop/副本26年度刀具合约询价单(1).xls"
```

执行成功后会覆盖生成：

`data/knife-quotes.js`

终端会输出类似结果：

```text
Excel: /Users/jsh/Desktop/副本26年度刀具合约询价单(1).xls
Sheet: 报价单
Rows: 291
Unique names: 108
Unique specs: 246
Output: /Users/jsh/WeChatProjects/miniprogram-1/data/knife-quotes.js
```

## 更新后检查什么

建议至少检查这几项：

1. 打开小程序首页，确认筛选结果能正常显示卡片。
2. 点击“详细表格”，确认横屏表格页能正常显示全部数据。
3. 随机搜索几个名称和规格，确认筛选结果和 Excel 对得上。
4. 检查编码、价格是否正常，没有出现 `310.0` 这种格式异常。

## 如果 Excel 结构变了

下面这些情况需要一起改脚本或页面逻辑：

- `报价单` sheet 名称变了
- 表头不在第 3 行
- 列顺序调整了
- 不是 7 列了
- 文件从 `.xls` 改成了 `.xlsx`

对应处理方式：

- sheet 名变了：运行脚本时加 `--sheet`
- 表头行变了：运行脚本时加 `--header-row`
- 列顺序或字段变了：修改 [scripts/generate_quote_data.py](/Users/jsh/WeChatProjects/miniprogram-1/scripts/generate_quote_data.py)
- `.xlsx`：当前脚本用的是 `xlrd`，默认只适合 `.xls`，如果以后切到 `.xlsx`，建议改成 `openpyxl` 或 `pandas`

示例：

```bash
python3 scripts/generate_quote_data.py "/path/to/new.xls" --sheet "报价数据" --header-row 4
```

## 不建议手改的文件

不要手动编辑下面这个文件里的数据内容：

- [data/knife-quotes.js](/Users/jsh/WeChatProjects/miniprogram-1/data/knife-quotes.js)

原因很简单：

- 这个文件是生成产物
- 手改容易漏字段、漏转义
- 下次重新生成会被覆盖

正确做法是改 Excel，然后重新执行生成脚本。
