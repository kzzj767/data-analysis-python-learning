#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
数据分析技术 - Python学习平台
邝启竣 - 大二专属
10个基础项目的完整可运行代码
"""

print("="*60)
print("数据分析技术 - Python学习平台")
print("邝启竣 - 大二专属")
print("="*60)

# 导入必要的库
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import os

# 设置中文字体
plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS', 'WenQuanYi Micro Hei', 'Heiti TC']
plt.rcParams['axes.unicode_minus'] = False

print("\n📚 10个数据分析实战项目")
print("="*60)

projects = [
    "1. Python基础语法入门",
    "2. NumPy数组基础",
    "3. Pandas数据读取",
    "4. 数据清洗实战",
    "5. 数据可视化入门",
    "6. 描述性统计分析",
    "7. 文件读写操作",
    "8. 简单数据建模",
    "9. 综合案例分析",
    "10. 项目实战总结"
]

for p in projects:
    print(p)

print("\n请选择要运行的项目 (1-10，0退出):")

while True:
    choice = input("\n请输入项目编号: ").strip()
    
    if choice == '0':
        print("再见！加油学习！")
        break
    
    if not choice.isdigit():
        print("请输入数字！")
        continue
    
    choice = int(choice)
    
    if choice < 1 or choice > 10:
        print("请输入1-10之间的数字！")
        continue
    
    print(f"\n{'='*60}")
    print(f"项目{choice}: {projects[choice-1]}")
    print(f"{'='*60}")
    
    if choice == 1:
        # 项目1：Python基础语法入门
        print("\n✅ Python基础语法入门")
        print("\n--- 变量和数据类型 ---")
        name = "邝启竣"
        age = 20
        height = 1.75
        is_student = True
        print(f"姓名: {name}, 年龄: {age}, 身高: {height}m")
        
        print("\n--- 列表和字典 ---")
        scores = [85, 92, 78, 90]
        student = {'name': '邝启竣', 'age': 20, 'major': '数据分析'}
        print("成绩列表:", scores)
        print("学生信息:", student)
        
        print("\n--- 条件语句 ---")
        score = 85
        if score >= 90:
            print("优秀")
        elif score >= 80:
            print("良好")
        elif score >= 60:
            print("及格")
        else:
            print("不及格")
        
        print("\n--- 循环语句 ---")
        for i in range(5):
            print(f"第 {i+1} 次循环")
        
        print("\n--- 函数 ---")
        def calculate_average(scores):
            return sum(scores) / len(scores)
        avg = calculate_average([85, 92, 78, 90])
        print(f"平均分: {avg}")
        
    elif choice == 2:
        # 项目2：NumPy数组基础
        print("\n✅ NumPy数组基础")
        
        arr1 = np.array([1, 2, 3, 4, 5])
        print("一维数组:", arr1)
        
        arr2 = np.array([[1, 2, 3], [4, 5, 6]])
        print("二维数组:\n", arr2)
        
        zeros = np.zeros((3, 3))
        print("全零数组:\n", zeros)
        
        print("\n--- 统计计算 ---")
        data = np.array([85, 92, 78, 90, 88, 95, 82, 79, 88, 91])
        print(f"平均值: {np.mean(data):.2f}")
        print(f"中位数: {np.median(data)}")
        print(f"标准差: {np.std(data):.2f}")
        
    elif choice == 3:
        # 项目3：Pandas数据读取
        print("\n✅ Pandas数据处理")
        
        data = {
            '姓名': ['邝启竣', '张三', '李四', '王五', '赵六'],
            '年龄': [20, 21, 19, 22, 20],
            '语文': [85, 92, 78, 90, 88],
            '数学': [90, 85, 95, 80, 87],
            '英语': [88, 90, 82, 85, 91]
        }
        df = pd.DataFrame(data)
        print("原始数据:\n", df)
        
        df['总分'] = df[['语文', '数学', '英语']].sum(axis=1)
        df['平均分'] = df[['语文', '数学', '英语']].mean(axis=1)
        print("\n添加总分和平均分:\n", df)
        
        print("\n--- 统计描述 ---")
        print(df.describe())
        
    elif choice == 4:
        # 项目4：数据清洗实战
        print("\n✅ 数据清洗实战")
        
        data = {
            '姓名': ['张三', '李四', None, '赵六', '钱七', '李四'],
            '年龄': [20, None, 19, 22, 20, 21],
            '成绩': [85, 92, 78, None, 88, 92],
            '专业': ['数据分析', '计算机', '统计学', '数据分析', None, '计算机']
        }
        df = pd.DataFrame(data)
        print("原始数据:\n", df)
        
        print("\n--- 缺失值情况 ---")
        print(df.isnull().sum())
        
        df_filled = df.copy()
        df_filled['姓名'] = df_filled['姓名'].fillna('未知')
        df_filled['年龄'] = df_filled['年龄'].fillna(df_filled['年龄'].mean())
        df_filled['成绩'] = df_filled['成绩'].fillna(df_filled['成绩'].median())
        df_filled['专业'] = df_filled['专业'].fillna(df_filled['专业'].mode()[0])
        print("\n填充后:\n", df_filled)
        
        df_unique = df_filled.drop_duplicates()
        print("\n去重后:\n", df_unique)
        
    elif choice == 5:
        # 项目5：数据可视化入门
        print("\n✅ 数据可视化入门")
        
        subjects = ['语文', '数学', '英语', '物理', '化学']
        scores = [85, 92, 88, 78, 90]
        
        plt.figure(figsize=(10, 6))
        bars = plt.bar(subjects, scores, color='#3776AB')
        plt.title('邝启竣的各科成绩')
        plt.xlabel('科目')
        plt.ylabel('分数')
        plt.ylim(0, 100)
        
        for bar in bars:
            height = bar.get_height()
            plt.text(bar.get_x() + bar.get_width()/2, height, f'{height}', ha='center', va='bottom')
        
        plt.show()
        print("图表已显示！")
        
    elif choice == 6:
        # 项目6：描述性统计分析
        print("\n✅ 描述性统计分析")
        
        scores = np.array([
            78, 85, 92, 68, 88, 75, 95, 82, 70, 90,
            85, 78, 88, 92, 65, 80, 92, 78, 85, 88,
            72, 95, 80, 85, 90, 75, 88, 82, 90, 78
        ])
        print("成绩数据:", scores)
        
        mean = np.mean(scores)
        median = np.median(scores)
        std = np.std(scores, ddof=1)
        
        values, counts = np.unique(scores, return_counts=True)
        mode = values[np.argmax(counts)]
        
        print(f"\n平均值: {mean:.2f}")
        print(f"中位数: {median}")
        print(f"众数: {mode}")
        print(f"标准差: {std:.2f}")
        
        A = len(scores[scores >= 90])
        B = len(scores[(scores >= 80) & (scores < 90)])
        C = len(scores[(scores >= 60) & (scores < 80)])
        D = len(scores[scores < 60])
        print(f"\nA等(90+): {A}人")
        print(f"B等(80-89): {B}人")
        print(f"C等(60-79): {C}人")
        print(f"D等(<60): {D}人")
        
    elif choice == 7:
        # 项目7：文件读写操作
        print("\n✅ 文件读写操作")
        
        data = {
            '日期': ['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-04', '2024-01-05'],
            '产品': ['A', 'B', 'A', 'C', 'B'],
            '销量': [100, 150, 120, 80, 160],
            '单价': [50, 60, 50, 70, 60]
        }
        df = pd.DataFrame(data)
        df['销售额'] = df['销量'] * df['单价']
        
        df.to_csv('sales_data.csv', index=False, encoding='utf-8-sig')
        print("销售数据已保存到 sales_data.csv")
        
        df_read = pd.read_csv('sales_data.csv', encoding='utf-8-sig')
        print("\n读取的数据:\n", df_read)
        
        total = df_read['销售额'].sum()
        avg = df_read['销售额'].mean()
        print(f"\n总销售额: {total}元")
        print(f"平均日销售额: {avg:.2f}元")
        
    elif choice == 8:
        # 项目8：简单数据建模
        print("\n✅ 简单数据建模")
        
        ad_cost = np.array([5, 6, 7, 8, 9, 10, 11, 12, 13, 14])
        sales = np.array([25, 30, 32, 38, 42, 45, 48, 52, 55, 60])
        
        n = len(ad_cost)
        w = (n * np.sum(ad_cost * sales) - np.sum(ad_cost) * np.sum(sales)) / \
            (n * np.sum(ad_cost ** 2) - (np.sum(ad_cost)) ** 2)
        b = (np.sum(sales) - w * np.sum(ad_cost)) / n
        
        print(f"回归方程: 销售额 = {w:.2f} * 广告费用 + {b:.2f}")
        
        def predict(ad):
            return w * ad + b
        
        pred_20 = predict(20)
        print(f"广告费用20万时，预测销售额: {pred_20:.1f}万")
        
        plt.figure(figsize=(10, 6))
        plt.scatter(ad_cost, sales, color='#3776AB', alpha=0.6, label='实际数据')
        plt.plot(ad_cost, w * ad_cost + b, color='#EF4444', linewidth=2, label='回归直线')
        plt.xlabel('广告费用(万)')
        plt.ylabel('销售额(万)')
        plt.title('广告费用与销售额关系')
        plt.legend()
        plt.grid(True, alpha=0.3)
        plt.show()
        print("图表已显示！")
        
    elif choice == 9:
        # 项目9：综合案例分析
        print("\n✅ 综合案例分析")
        
        np.random.seed(42)
        names = ['学生' + str(i) for i in range(1, 31)]
        data = {
            '姓名': names,
            '性别': np.random.choice(['男', '女'], 30),
            '语文': np.random.randint(60, 100, 30),
            '数学': np.random.randint(55, 100, 30),
            '英语': np.random.randint(60, 100, 30),
            '物理': np.random.randint(55, 100, 30),
            '化学': np.random.randint(60, 100, 30)
        }
        df = pd.DataFrame(data)
        df['总分'] = df[['语文', '数学', '英语', '物理', '化学']].sum(axis=1)
        df['平均分'] = df[['语文', '数学', '英语', '物理', '化学']].mean(axis=1)
        
        print("前5名学生:\n", df.head())
        print("\n统计描述:\n", df.describe())
        
        print("\n平均分最高的学生:")
        print(df.loc[df['平均分'].idxmax(), ['姓名', '平均分']])
        
        print("\n各科平均分:")
        print(df[['语文', '数学', '英语', '物理', '化学']].mean())
        
        print("\n男女平均分对比:")
        print(df.groupby('性别')['平均分'].mean())
        
        fig, axes = plt.subplots(2, 2, figsize=(15, 12))
        axes[0, 0].hist(df['总分'], bins=10, color='#3776AB', alpha=0.7, edgecolor='black')
        axes[0, 0].set_title('总分分布直方图')
        axes[0, 0].set_xlabel('总分')
        axes[0, 0].set_ylabel('人数')
        
        subjects = ['语文', '数学', '英语', '物理', '化学']
        avg_scores = df[subjects].mean()
        axes[0, 1].bar(subjects, avg_scores, color=['#3776AB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'])
        axes[0, 1].set_title('各科平均分对比')
        axes[0, 1].set_ylabel('分数')
        axes[0, 1].set_ylim(0, 100)
        
        axes[1, 0].scatter(df['语文'], df['数学'], alpha=0.6, color='#3776AB')
        axes[1, 0].set_title('语文与数学成绩关系')
        axes[1, 0].set_xlabel('语文')
        axes[1, 0].set_ylabel('数学')
        
        gender_avg = df.groupby('性别')['平均分'].mean()
        axes[1, 1].bar(gender_avg.index, gender_avg.values, color=['#3776AB', '#10B981'])
        axes[1, 1].set_title('男女平均分对比')
        axes[1, 1].set_ylabel('平均分')
        axes[1, 1].set_ylim(0, 100)
        
        plt.tight_layout()
        plt.show()
        print("图表已显示！")
        
        df.to_csv('student_analysis.csv', index=False, encoding='utf-8-sig')
        print("\n分析结果已保存到 student_analysis.csv")
        
    elif choice == 10:
        # 项目10：项目实战总结
        print("\n✅ 项目实战总结")
        
        print("="*60)
        print("数据分析技术 - 邝启竣 - 项目实战")
        print("="*60)
        
        print("\n1. 问题定义")
        print("目标：分析电商销售数据，找出热销产品、销售趋势")
        
        np.random.seed(2024)
        dates = pd.date_range('2024-01-01', '2024-06-30', periods=200)
        products = np.random.choice(['手机', '电脑', '平板', '耳机', '充电器'], 200)
        categories = np.random.choice(['电子产品', '配件'], 200)
        prices = np.random.choice([199, 299, 999, 2999, 5999], 200)
        quantities = np.random.randint(1, 5, 200)
        
        sales_data = pd.DataFrame({
            '日期': dates,
            '产品': products,
            '类别': categories,
            '单价': prices,
            '数量': quantities
        })
        sales_data['销售额'] = sales_data['单价'] * sales_data['数量']
        print(f"\n数据规模: {sales_data.shape[0]} 条记录")
        print("前5条数据:\n", sales_data.head())
        
        print("\n2. 探索性分析")
        product_sales = sales_data.groupby('产品')['销售额'].sum().sort_values(ascending=False)
        print("\n各产品销售额:")
        print(product_sales)
        
        sales_data['月份'] = sales_data['日期'].dt.to_period('M')
        monthly_sales = sales_data.groupby('月份')['销售额'].sum()
        print("\n月度销售额:")
        print(monthly_sales)
        
        fig, axes = plt.subplots(2, 2, figsize=(16, 12))
        colors = ['#3776AB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']
        axes[0, 0].bar(product_sales.index, product_sales.values, color=colors)
        axes[0, 0].set_title('各产品总销售额', fontsize=14)
        axes[0, 0].set_ylabel('销售额(元)')
        axes[0, 0].tick_params(axis='x', rotation=45)
        
        months_str = [str(m) for m in monthly_sales.index]
        axes[0, 1].plot(months_str, monthly_sales.values, marker='o', linewidth=2, color='#3776AB')
        axes[0, 1].set_title('月度销售趋势', fontsize=14)
        axes[0, 1].set_xlabel('月份')
        axes[0, 1].set_ylabel('销售额(元)')
        axes[0, 1].tick_params(axis='x', rotation=45)
        axes[0, 1].grid(True, alpha=0.3)
        
        axes[1, 0].hist(sales_data['单价'], bins=10, color='#10B981', alpha=0.7, edgecolor='black')
        axes[1, 0].set_title('产品价格分布', fontsize=14)
        axes[1, 0].set_xlabel('价格(元)')
        axes[1, 0].set_ylabel('频次')
        
        category_sales = sales_data.groupby('类别')['销售额'].sum()
        axes[1, 1].pie(category_sales.values, labels=category_sales.index, autopct='%1.1f%%', colors=['#3776AB', '#10B981'])
        axes[1, 1].set_title('各类别销售额占比', fontsize=14)
        
        plt.tight_layout()
        plt.show()
        print("\n图表已显示！")
        
        print("\n3. 结论与建议")
        print("✓ 手机是最热销的产品")
        print("✓ 电子产品销售额占比最大")
        print("\n建议：增加手机库存和营销投入")
        
        sales_data.to_csv('ecommerce_sales_analysis.csv', index=False, encoding='utf-8-sig')
        print("\n分析报告已保存到 ecommerce_sales_analysis.csv")
        
        print("\n" + "="*60)
        print("项目实战完成！邝启竣很棒！")
        print("="*60)
        
    print("\n" + "="*60)
    print("项目运行完成！")
    print("="*60)

if __name__ == "__main__":
    try:
        pass
    except Exception as e:
        print(f"错误: {e}")
        print("\n提示：请确保已安装所需库")
        print("pip install pandas numpy matplotlib openpyxl")