# PS09-03 进入 CLOTHES 后，页头无法再展开子分类

**需求依据**　REQ-1.2，见[课程需求](../../requirements/requirements.yaml)。

**白盒设计**　frontend/src/foundation/Shell.tsx 的 ClothesMenu 仅在 open && !onParentCategory 时渲染子菜单。

**新增覆盖**　REQ-1.2.spec.ts 从首页展开页头菜单。这里先进入父分类，再使用同一个全局导航控件。

## 前置条件

匿名访客，在桌面宽度打开首页。 使用提交 `cfacdb1` 的课程种子数据。环境与重置方法见[运行说明](README.md#运行方法)。

## 复现步骤

1. 点击页头 CLOTHES，确认页面主标题为 CLOTHES。
2. 将鼠标移到 Logo，再移回页头 CLOTHES。
3. 仅在 Global navigation 内检查 Men 链接。正文 Subcategories 区域有独立的同名入口。

## 预期与实测

**预期**　悬停 CLOTHES 应显示子分类，进入父分类后全局导航仍应提供 Men。

**实际**　两轮独立运行均复现。页头没有显示 Men，正文中的同名链接仍存在。

[查看 PS09-03 自动化断言](team-09.spec.ts#L31)

## 实测证据

- [两轮原始复验及截图补跑日志](evidence/ps09-03.jsonl)
- [查看实测截图](evidence/ps09-03.jpg)
