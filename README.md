#  Magic Tower Lite（魔塔精简版）  

- 一个基于 Vue + TypeScript 的轻量级魔塔游戏

## 功能特性  
- 经典魔塔玩法，包含楼层探索、战斗、道具收集  
- 响应式 UI，适配 PC 和移动端  
- 数据驱动，所有关卡和怪物数据可配置

## 项目亮点
- 使用Pinia管理全局状态，游戏数据拆分成角色属性、地图数据、进度情况等.
- 实现地图的“按需响应式”，动态地图生成，可使用JSON初始化文件快速引入新地图。 
- 方块交互逻辑划分为独立处理器,增加方块类型时仅需扩展对应handlers对象。
- 使用对象哈希映射替代条件判断，优化方块类型判断的时间复杂度从O(n)→O(1)。
- 使用Capacitor将Vue工程转换为Android原生应用，借助filesystem实现游戏存档持久化。
- 基于aStar算法的可中断自动寻路功能设计，提高游戏人物移动效率，简化和丰富操作方式。

## 项目功能演示

### 主页面和简介

<img src="D:\JavaWeb Learning\pro\magic-tower-lite\images\主页面.png" alt="主页面" style="zoom: 80%;" /><img src="D:\JavaWeb Learning\pro\magic-tower-lite\images\简介.png" alt="简介" style="zoom: 80%;" />

### 对话和物品拾取

<img src="D:\JavaWeb Learning\pro\magic-tower-lite\images\对话.png" alt="对话" style="zoom:80%;" /><img src="D:\JavaWeb Learning\pro\magic-tower-lite\images\拾取物品.png" alt="拾取物品" style="zoom:80%;" />

### 战斗

<img src="D:\JavaWeb Learning\pro\magic-tower-lite\images\战斗.png" alt="战斗" style="zoom:80%;" />

### 飞行器和怪物图鉴

<img src="D:\JavaWeb Learning\pro\magic-tower-lite\images\飞行器.png" alt="飞行器" style="zoom:80%;" /><img src="D:\JavaWeb Learning\pro\magic-tower-lite\images\怪物图鉴.png" alt="怪物图鉴" style="zoom:80%;" />
