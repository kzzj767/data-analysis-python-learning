const exercises = [
    {
        id: 1,
        title: "Python基础语法入门",
        description: "学习Python的基本语法结构，包括变量、数据类型、运算符等。这是数据分析的第一步！",
        tips: "提示：先理解基础概念，再动手实践。代码的缩进在Python中非常重要。",
        difficulty: "easy",
        learningResources: [
            { name: "Python基础教程", url: "https://www.runoob.com/python3/python3-basic-syntax.html" },
            { name: "变量与数据类型", url: "https://www.liaoxuefeng.com/wiki/1016959663602400/1016960459947712" }
        ],
        exampleCode: `# Python基础语法示例

# 1. 变量和数据类型
name = "邝启竣"  # 字符串
age = 20         # 整数
height = 1.75    # 浮点数
is_student = True # 布尔值

print(f"姓名: {name}")
print(f"年龄: {age}")

# 2. 列表和字典
scores = [85, 92, 78, 90]  # 列表
student = {                # 字典
    "name": "邝启竣",
    "age": 20,
    "major": "数据分析"
}

print("成绩列表:", scores)
print("学生信息:", student)

# 3. 条件语句
score = 85
if score >= 90:
    print("优秀")
elif score >= 80:
    print("良好")
elif score >= 60:
    print("及格")
else:
    print("不及格")

# 4. 循环语句
for i in range(5):
    print(f"第 {i+1} 次循环")

# 5. 函数定义
def calculate_average(scores):
    """计算平均值"""
    return sum(scores) / len(scores)

avg = calculate_average([85, 92, 78, 90])
print(f"平均分: {avg}")`,
        initialCode: `# 练习：Python基础语法
# 请在下方完成练习任务

# 任务1：创建变量存储你的姓名、年龄、专业
# 并打印出来

# 任务2：创建一个列表存储3门课程的成绩
# 计算并打印平均分

# 任务3：使用条件语句判断成绩等级
# >=90:优秀, >=80:良好, >=60:及格, <60:不及格

def check_grade(score):
    # 在这里写代码
    pass

# 测试你的函数
print(check_grade(85))`,
        tests: [
            { input: "check_grade(95)", expected: "优秀" },
            { input: "check_grade(85)", expected: "良好" },
            { input: "check_grade(65)", expected: "及格" }
        ]
    },
    {
        id: 2,
        title: "NumPy数组基础",
        description: "学习NumPy库的基本使用，掌握数组的创建、操作和基本运算，为数据分析打下基础。",
        tips: "提示：NumPy是Python数据分析的核心库之一，一定要熟练掌握！",
        difficulty: "easy",
        learningResources: [
            { name: "NumPy快速入门", url: "https://www.runoob.com/numpy/numpy-tutorial.html" },
            { name: "NumPy官方文档", url: "https://numpy.org/doc/stable/user/quickstart.html" }
        ],
        exampleCode: `# NumPy数组基础示例

import numpy as np

# 1. 创建数组
# 从列表创建
arr1 = np.array([1, 2, 3, 4, 5])
print("一维数组:", arr1)

# 创建二维数组
arr2 = np.array([[1, 2, 3], [4, 5, 6]])
print("二维数组:\\n", arr2)

# 创建特殊数组
zeros = np.zeros((3, 3))      # 全0数组
ones = np.ones((2, 4))        # 全1数组
arange = np.arange(0, 10, 2) # 等差数列
print("0到10步长2:", arange)

# 2. 数组属性
print("形状:", arr2.shape)
print("维度:", arr2.ndim)
print("数据类型:", arr2.dtype)
print("元素个数:", arr2.size)

# 3. 数组运算
a = np.array([1, 2, 3])
b = np.array([4, 5, 6])

print("加法:", a + b)
print("乘法:", a * b)
print("点积:", np.dot(a, b))

# 4. 统计函数
data = np.array([85, 92, 78, 90, 88, 95, 82, 79, 88, 91])
print("平均值:", np.mean(data))
print("中位数:", np.median(data))
print("标准差:", np.std(data))
print("最大值:", np.max(data))
print("最小值:", np.min(data))`,
        initialCode: `# 练习：NumPy数组基础
import numpy as np

# 任务1：创建一个包含10个随机数的数组
# 计算它们的平均值、最大值和最小值

# 任务2：创建一个3x3的矩阵
# 计算矩阵的转置

# 任务3：实现一个函数，接收数组，返回标准化后的数据
# 标准化公式：(x - mean) / std

def normalize_data(arr):
    # 在这里写代码
    pass

# 测试你的函数
data = np.array([85, 92, 78, 90, 88])
normalized = normalize_data(data)
print("标准化后:", normalized)`,
        tests: [
            { input: "type(np.array([1,2,3]))", expected: "<class 'numpy.ndarray'>" },
            { input: "np.sum(np.array([1,2,3]))", expected: 6 }
        ]
    },
    {
        id: 3,
        title: "Pandas数据读取",
        description: "学习使用Pandas读取和处理表格数据，掌握DataFrame的基本操作。",
        tips: "提示：Pandas是数据分析最常用的库，学会处理数据是第一步！",
        difficulty: "easy",
        learningResources: [
            { name: "Pandas入门教程", url: "https://www.runoob.com/pandas/pandas-tutorial.html" },
            { name: "Pandas官方文档", url: "https://pandas.pydata.org/docs/getting_started/index.html" }
        ],
        exampleCode: `# Pandas数据处理示例

import pandas as pd
import numpy as np

# 1. 创建DataFrame
data = {
    '姓名': ['张三', '李四', '王五', '赵六', '钱七'],
    '年龄': [20, 21, 19, 22, 20],
    '成绩': [85, 92, 78, 90, 88],
    '专业': ['数据分析', '计算机', '统计学', '数据分析', '计算机']
}
df = pd.DataFrame(data)
print("原始数据:\\n", df)

# 2. 数据查看
print("前3行:\\n", df.head(3))
print("数据形状:", df.shape)
print("列名:", df.columns)
print("数据类型:\\n", df.dtypes)
print("统计信息:\\n", df.describe())

# 3. 数据选择
print("姓名列:\\n", df['姓名'])
print("第0行:\\n", df.iloc[0])
print("前2行的姓名和成绩:\\n", df.loc[:1, ['姓名', '成绩']])

# 4. 数据筛选
good_students = df[df['成绩'] >= 90]
print("成绩优秀的学生:\\n", good_students)

data_analyst = df[df['专业'] == '数据分析']
print("数据分析专业的学生:\\n", data_analyst)

# 5. 数据排序
sorted_by_score = df.sort_values('成绩', ascending=False)
print("按成绩降序排列:\\n", sorted_by_score)

# 6. 数据分组
grouped = df.groupby('专业')['成绩'].mean()
print("各专业平均成绩:\\n", grouped)`,
        initialCode: `# 练习：Pandas数据处理
import pandas as pd

# 任务1：创建一个学生成绩DataFrame
# 包含姓名、语文、数学、英语成绩

# 任务2：计算每个学生的总分和平均分

# 任务3：筛选出平均分大于等于85的学生

# 任务4：计算各科的平均分

def analyze_scores():
    # 在这里写代码
    data = {
        '姓名': ['邝启竣', '同学A', '同学B', '同学C', '同学D'],
        '语文': [85, 92, 78, 90, 88],
        '数学': [90, 85, 95, 80, 87],
        '英语': [88, 90, 82, 85, 91]
    }
    df = pd.DataFrame(data)
    
    # 计算总分和平均分
    df['总分'] = df[['语文', '数学', '英语']].sum(axis=1)
    df['平均分'] = df[['语文', '数学', '英语']].mean(axis=1)
    
    return df

# 测试你的代码
result = analyze_scores()
print("成绩分析:\\n", result)`,
        tests: [
            { input: "isinstance(analyze_scores(), pd.DataFrame)", expected: true }
        ]
    },
    {
        id: 4,
        title: "数据清洗实战",
        description: "学习处理缺失值、重复值和异常值，掌握数据清洗的基本技巧。",
        tips: "提示：数据清洗是数据分析的重要环节，好的数据质量才能得到可靠的结果！",
        difficulty: "medium",
        learningResources: [
            { name: "数据清洗技巧", url: "https://www.cnblogs.com/wj-1314/p/10214366.html" },
            { name: "Pandas处理缺失值", url: "https://pandas.pydata.org/docs/user_guide/missing_data.html" }
        ],
        exampleCode: `# 数据清洗实战示例

import pandas as pd
import numpy as np

# 1. 创建包含缺失值的数据
data = {
    '姓名': ['张三', '李四', None, '赵六', '钱七', '李四'],
    '年龄': [20, None, 19, 22, 20, 21],
    '成绩': [85, 92, 78, None, 88, 92],
    '专业': ['数据分析', '计算机', '统计学', '数据分析', None, '计算机']
}
df = pd.DataFrame(data)
print("原始数据:\\n", df)

# 2. 检查缺失值
print("缺失值情况:\\n", df.isnull().sum())

# 3. 处理缺失值
# 方法1：删除包含缺失值的行
df_drop = df.dropna()
print("删除缺失值后:\\n", df_drop)

# 方法2：填充缺失值
df_filled = df.copy()
df_filled['姓名'] = df_filled['姓名'].fillna('未知')
df_filled['年龄'] = df_filled['年龄'].fillna(df_filled['年龄'].mean())
df_filled['成绩'] = df_filled['成绩'].fillna(df_filled['成绩'].median())
df_filled['专业'] = df_filled['专业'].fillna(df_filled['专业'].mode()[0])
print("填充缺失值后:\\n", df_filled)

# 4. 处理重复值
print("重复行数:", df.duplicated().sum())
df_unique = df.drop_duplicates()
print("删除重复值后:\\n", df_unique)

# 5. 处理异常值
scores = [85, 92, 78, 90, 88, 150, 95, 82, -10, 88]
Q1 = np.percentile(scores, 25)
Q3 = np.percentile(scores, 75)
IQR = Q3 - Q1
lower_bound = Q1 - 1.5 * IQR
upper_bound = Q3 + 1.5 * IQR
clean_scores = [x for x in scores if lower_bound <= x <= upper_bound]
print("原始成绩:", scores)
print("清洗后成绩:", clean_scores)`,
        initialCode: `# 练习：数据清洗实战
import pandas as pd
import numpy as np

# 任务1：创建包含缺失值和重复值的销售数据
# 日期、产品、销量、价格

# 任务2：处理缺失值
# 数值型用均值填充，类别型用众数填充

# 任务3：删除重复数据

# 任务4：检查并处理异常值

def clean_sales_data():
    # 在这里写代码
    data = {
        '日期': ['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-02', '2024-01-04'],
        '产品': ['A', 'B', None, 'B', 'A'],
        '销量': [100, 150, 120, 150, None],
        '价格': [50, 60, 55, 60, 50]
    }
    df = pd.DataFrame(data)
    
    # 处理缺失值
    df['产品'] = df['产品'].fillna(df['产品'].mode()[0])
    df['销量'] = df['销量'].fillna(df['销量'].mean())
    
    # 删除重复值
    df = df.drop_duplicates()
    
    return df

# 测试你的函数
cleaned_df = clean_sales_data()
print("清洗后的数据:\\n", cleaned_df)`,
        tests: [
            { input: "clean_sales_data().duplicated().sum()", expected: 0 }
        ]
    },
    {
        id: 5,
        title: "数据可视化入门",
        description: "学习使用Matplotlib创建基本图表，包括折线图、柱状图、散点图等。",
        tips: "提示：好的图表能让数据说话，可视化是数据分析的重要技能！",
        difficulty: "medium",
        learningResources: [
            { name: "Matplotlib入门", url: "https://www.runoob.com/numpy/numpy-matplotlib.html" },
            { name: "Matplotlib官方教程", url: "https://matplotlib.org/stable/tutorials/introductory/pyplot.html" }
        ],
        exampleCode: `# 数据可视化入门示例

import matplotlib.pyplot as plt
import numpy as np

# 设置中文字体
plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS']
plt.rcParams['axes.unicode_minus'] = False

# 1. 折线图
months = ['1月', '2月', '3月', '4月', '5月', '6月']
sales = [120, 135, 148, 165, 180, 175]
plt.figure(figsize=(10, 6))
plt.plot(months, sales, marker='o', linewidth=2, color='blue', label='销售额')
plt.title('2024年上半年销售额趋势')
plt.xlabel('月份')
plt.ylabel('销售额(万元)')
plt.legend()
plt.grid(True, alpha=0.3)
plt.show()

# 2. 柱状图
categories = ['产品A', '产品B', '产品C', '产品D']
revenues = [350, 420, 280, 390]
plt.figure(figsize=(10, 6))
bars = plt.bar(categories, revenues, color=['#3776AB', '#10B981', '#F59E0B', '#EF4444'])
plt.title('各产品收入对比')
plt.xlabel('产品')
plt.ylabel('收入(万元)')
for bar in bars:
    height = bar.get_height()
    plt.text(bar.get_x() + bar.get_width()/2, height, f'{height}', ha='center', va='bottom')
plt.show()

# 3. 散点图
x = np.random.rand(50) * 100
y = 2 * x + np.random.randn(50) * 10
plt.figure(figsize=(10, 6))
plt.scatter(x, y, alpha=0.6, color='#3776AB')
plt.title('广告费用与销售额关系')
plt.xlabel('广告费用(万元)')
plt.ylabel('销售额(万元)')
z = np.polyfit(x, y, 1)
p = np.poly1d(z)
plt.plot(x, p(x), "r--")
plt.show()

# 4. 饼图
market_share = [35, 25, 20, 12, 8]
companies = ['公司A', '公司B', '公司C', '公司D', '其他']
plt.figure(figsize=(10, 6))
plt.pie(market_share, labels=companies, autopct='%1.1f%%', startangle=90)
plt.title('市场占有率')
plt.axis('equal')
plt.show()`,
        initialCode: `# 练习：数据可视化入门
import matplotlib.pyplot as plt
import numpy as np

# 任务1：创建学生成绩数据并绘制柱状图

# 任务2：绘制学习时间与成绩的散点图

# 任务3：绘制成绩分布的饼图

def plot_grades():
    # 在这里写代码
    plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS']
    plt.rcParams['axes.unicode_minus'] = False
    
    # 成绩数据
    subjects = ['语文', '数学', '英语', '物理', '化学']
    scores = [85, 92, 88, 78, 90]
    
    # 创建柱状图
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

# 运行函数
plot_grades()`,
        tests: []
    },
    {
        id: 6,
        title: "描述性统计分析",
        description: "学习计算均值、中位数、标准差等统计指标，掌握描述性统计的基本方法。",
        tips: "提示：描述性统计是数据分析的基础，帮助你快速了解数据特征！",
        difficulty: "medium",
        learningResources: [
            { name: "描述性统计", url: "https://www.jianshu.com/p/5453c5e57d85" },
            { name: "统计学基础", url: "https://www.runoob.com/statistics/statistics-tutorial.html" }
        ],
        exampleCode: `# 描述性统计分析示例

import numpy as np
import pandas as pd

# 1. 准备数据
scores = np.array([85, 92, 78, 90, 88, 95, 82, 79, 88, 91, 
                   85, 90, 87, 83, 92, 86, 89, 84, 91, 88])
print("成绩数据:", scores)

# 2. 集中趋势测量
mean = np.mean(scores)
median = np.median(scores)
# 计算众数
values, counts = np.unique(scores, return_counts=True)
mode = values[np.argmax(counts)]

print(f"平均值: {mean:.2f}")
print(f"中位数: {median}")
print(f"众数: {mode}")

# 3. 离散程度测量
variance = np.var(scores, ddof=1)  # 样本方差
std_dev = np.std(scores, ddof=1)  # 样本标准差
range_val = np.max(scores) - np.min(scores)
Q1 = np.percentile(scores, 25)
Q3 = np.percentile(scores, 75)
IQR = Q3 - Q1

print(f"方差: {variance:.2f}")
print(f"标准差: {std_dev:.2f}")
print(f"极差: {range_val}")
print(f"四分位距: {IQR}")

# 4. 使用Pandas进行统计
data = pd.Series(scores)
print("\\nPandas统计描述:\\n", data.describe())

# 5. 相关性分析
study_hours = [6, 8, 5, 7, 7, 9, 6, 5, 7, 8, 6, 7, 7, 6, 8, 6, 7, 6, 8, 7]
correlation = np.corrcoef(scores, study_hours)[0, 1]
print(f"学习时间与成绩的相关系数: {correlation:.3f}")`,
        initialCode: `# 练习：描述性统计分析
import numpy as np
import pandas as pd

# 任务1：创建班级成绩数据
# 计算平均分、中位数、众数

# 任务2：计算方差、标准差、极差

# 任务3：分析成绩分布情况

def analyze_class_scores():
    # 在这里写代码
    scores = np.array([
        78, 85, 92, 68, 88, 75, 95, 82, 70, 90,
        85, 78, 88, 92, 65, 80, 92, 78, 85, 88,
        72, 95, 80, 85, 90, 75, 88, 82, 90, 78
    ])
    
    # 计算统计量
    mean = np.mean(scores)
    median = np.median(scores)
    std = np.std(scores, ddof=1)
    
    # 成绩分布
    A = len(scores[scores >= 90])
    B = len(scores[(scores >= 80) & (scores < 90)])
    C = len(scores[(scores >= 60) & (scores < 80)])
    D = len(scores[scores < 60])
    
    return {
        '平均分': mean,
        '中位数': median,
        '标准差': std,
        'A等': A,
        'B等': B,
        'C等': C,
        'D等': D
    }

# 测试你的函数
result = analyze_class_scores()
print("班级成绩分析:")
for key, value in result.items():
    if isinstance(value, float):
        print(f"{key}: {value:.2f}")
    else:
        print(f"{key}: {value}")`,
        tests: [
            { input: "isinstance(analyze_class_scores(), dict)", expected: True }
        ]
    },
    {
        id: 7,
        title: "文件读写操作",
        description: "学习读写CSV、Excel等文件格式，掌握数据的导入和导出。",
        tips: "提示：实际工作中经常需要处理各种格式的数据文件，这是必备技能！",
        difficulty: "medium",
        learningResources: [
            { name: "Pandas文件操作", url: "https://www.runoob.com/pandas/pandas-read-write.html" },
            { name: "Python文件I/O", url: "https://www.liaoxuefeng.com/wiki/1016959663602400/1017066507208736" }
        ],
        exampleCode: `# 文件读写操作示例

import pandas as pd
import numpy as np
import os

# 1. 准备数据
data = {
    '姓名': ['邝启竣', '张三', '李四', '王五', '赵六'],
    '学号': [2024001, 2024002, 2024003, 2024004, 2024005],
    '语文': [85, 92, 78, 90, 88],
    '数学': [90, 85, 95, 80, 87],
    '英语': [88, 90, 82, 85, 91]
}
df = pd.DataFrame(data)

# 2. 写入CSV文件
df.to_csv('student_scores.csv', index=False, encoding='utf-8-sig')
print("CSV文件已保存")

# 3. 读取CSV文件
df_read = pd.read_csv('student_scores.csv', encoding='utf-8-sig')
print("读取的CSV数据:\\n", df_read)

# 4. 写入Excel文件
try:
    df.to_excel('student_scores.xlsx', index=False, sheet_name='成绩表')
    print("Excel文件已保存")
except ImportError:
    print("请安装openpyxl: pip install openpyxl")

# 5. 读取Excel文件
try:
    df_excel = pd.read_excel('student_scores.xlsx', sheet_name='成绩表')
    print("读取的Excel数据:\\n", df_excel)
except ImportError:
    print("请安装openpyxl: pip install openpyxl")

# 6. 基本文件操作
# 写入文本文件
with open('notes.txt', 'w', encoding='utf-8') as f:
    f.write("数据分析技术学习笔记\\n")
    f.write("1. Python基础\\n")
    f.write("2. NumPy数组\\n")
    f.write("3. Pandas数据处理\\n")
    f.write("4. 数据可视化\\n")
print("文本文件已保存")

# 读取文本文件
with open('notes.txt', 'r', encoding='utf-8') as f:
    content = f.read()
print("读取的文本内容:\\n", content)`,
        initialCode: `# 练习：文件读写操作
import pandas as pd
import numpy as np

# 任务1：创建销售数据并保存为CSV文件

# 任务2：读取CSV文件并进行基本分析

# 任务3：保存分析结果到新文件

def save_and_analyze_sales():
    # 在这里写代码
    # 创建销售数据
    data = {
        '日期': ['2024-01-01', '2024-01-02', '2024-01-03', '2024-01-04', '2024-01-05'],
        '产品': ['A', 'B', 'A', 'C', 'B'],
        '销量': [100, 150, 120, 80, 160],
        '单价': [50, 60, 50, 70, 60]
    }
    df = pd.DataFrame(data)
    
    # 计算销售额
    df['销售额'] = df['销量'] * df['单价']
    
    # 保存文件
    df.to_csv('sales_data.csv', index=False, encoding='utf-8-sig')
    print("销售数据已保存到 sales_data.csv")
    
    # 读取并分析
    df_read = pd.read_csv('sales_data.csv', encoding='utf-8-sig')
    total_sales = df_read['销售额'].sum()
    avg_sales = df_read['销售额'].mean()
    
    print(f"总销售额: {total_sales}元")
    print(f"平均日销售额: {avg_sales:.2f}元")
    
    return df_read

# 测试你的函数
result = save_and_analyze_sales()
print("\\n销售数据:\\n", result)`,
        tests: [
            { input: "isinstance(save_and_analyze_sales(), pd.DataFrame)", expected: true }
        ]
    },
    {
        id: 8,
        title: "简单数据建模",
        description: "学习使用线性回归进行简单预测，了解数据建模的基本流程。",
        tips: "提示：线性回归是最基础的预测模型，理解其原理对学习更复杂的模型很有帮助！",
        difficulty: "medium",
        learningResources: [
            { name: "线性回归入门", url: "https://www.jianshu.com/p/7ebc1812e47b" },
            { name: "机器学习基础", url: "https://www.runoob.com/python/python-machine-learning.html" }
        ],
        exampleCode: `# 简单数据建模示例

import numpy as np
import matplotlib.pyplot as plt
plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS']
plt.rcParams['axes.unicode_minus'] = False

# 1. 准备数据：学习时间 vs 考试成绩
study_hours = np.array([2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 
                        3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).reshape(-1, 1)
scores = np.array([60, 65, 70, 75, 80, 85, 88, 90, 92, 95,
                   58, 68, 72, 78, 82, 86, 89, 93, 94, 97])

print("学习时间:", study_hours.flatten())
print("考试成绩:", scores)

# 2. 使用最小二乘法计算线性回归
# y = wx + b
x = study_hours.flatten()
y = scores

# 计算系数
n = len(x)
w = (n * np.sum(x * y) - np.sum(x) * np.sum(y)) / \
    (n * np.sum(x ** 2) - (np.sum(x)) ** 2)
b = (np.sum(y) - w * np.sum(x)) / n

print(f"回归方程: y = {w:.2f}x + {b:.2f}")

# 3. 预测函数
def predict_score(hours):
    return w * hours + b

# 测试预测
pred_8h = predict_score(8)
pred_10h = predict_score(10)
print(f"学习8小时预测分数: {pred_8h:.1f}")
print(f"学习10小时预测分数: {pred_10h:.1f}")

# 4. 可视化结果
plt.figure(figsize=(10, 6))
plt.scatter(study_hours, scores, color='#3776AB', alpha=0.6, label='实际数据')
plt.plot(study_hours, w * study_hours + b, color='#EF4444', linewidth=2, label='回归直线')
plt.xlabel('学习时间(小时)')
plt.ylabel('考试成绩')
plt.title('学习时间与成绩的关系')
plt.legend()
plt.grid(True, alpha=0.3)
plt.show()

# 5. 计算R方（决定系数）
y_pred = w * x + b
ss_res = np.sum((y - y_pred) ** 2)
ss_tot = np.sum((y - np.mean(y)) ** 2)
r_squared = 1 - (ss_res / ss_tot)
print(f"R方值: {r_squared:.3f}")`,
        initialCode: `# 练习：简单数据建模
import numpy as np
import matplotlib.pyplot as plt

# 任务1：创建广告费用和销售额的数据

# 任务2：计算线性回归方程

# 任务3：预测广告费用为20万时的销售额

def linear_regression_model():
    # 在这里写代码
    plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS']
    plt.rcParams['axes.unicode_minus'] = False
    
    # 数据：广告费用(万) vs 销售额(万)
    ad_cost = np.array([5, 6, 7, 8, 9, 10, 11, 12, 13, 14]).reshape(-1, 1)
    sales = np.array([25, 30, 32, 38, 42, 45, 48, 52, 55, 60])
    
    # 计算回归系数
    x = ad_cost.flatten()
    y = sales
    n = len(x)
    
    w = (n * np.sum(x * y) - np.sum(x) * np.sum(y)) / \
        (n * np.sum(x ** 2) - (np.sum(x)) ** 2)
    b = (np.sum(y) - w * np.sum(x)) / n
    
    # 预测函数
    def predict(ad):
        return w * ad + b
    
    # 预测
    pred_20 = predict(20)
    print(f"回归方程: 销售额 = {w:.2f} * 广告费用 + {b:.2f}")
    print(f"广告费用20万时，预测销售额: {pred_20:.1f}万")
    
    return w, b, predict

# 测试你的函数
w, b, predict = linear_regression_model()`,
        tests: []
    },
    {
        id: 9,
        title: "综合案例分析",
        description: "运用前面学到的知识，完成一个完整的数据分析案例。",
        tips: "提示：这是一个综合练习，把之前学过的所有技能都用上！",
        difficulty: "hard",
        learningResources: [
            { name: "数据分析案例", url: "https://www.kaggle.com/datasets" },
            { name: "数据分析流程", url: "https://www.jianshu.com/p/9f8f0d6c4a2c" }
        ],
        exampleCode: `# 综合案例分析：学生成绩分析

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS']
plt.rcParams['axes.unicode_minus'] = False

# 1. 数据准备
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

# 2. 数据清洗
df['总分'] = df[['语文', '数学', '英语', '物理', '化学']].sum(axis=1)
df['平均分'] = df[['语文', '数学', '英语', '物理', '化学']].mean(axis=1)
print("原始数据前5行:\\n", df.head())

# 3. 描述性统计
print("\\n统计描述:\\n", df.describe())

# 4. 数据分析
print("\\n平均分最高的学生:")
print(df.loc[df['平均分'].idxmax(), ['姓名', '平均分']])

print("\\n各科目平均分:")
print(df[['语文', '数学', '英语', '物理', '化学']].mean())

print("\\n男女平均分对比:")
print(df.groupby('性别')['平均分'].mean())

# 5. 数据可视化
fig, axes = plt.subplots(2, 2, figsize=(15, 12))

# 总分分布
axes[0, 0].hist(df['总分'], bins=10, color='#3776AB', alpha=0.7, edgecolor='black')
axes[0, 0].set_title('总分分布直方图')
axes[0, 0].set_xlabel('总分')
axes[0, 0].set_ylabel('人数')

# 各科成绩对比
subjects = ['语文', '数学', '英语', '物理', '化学']
avg_scores = df[subjects].mean()
axes[0, 1].bar(subjects, avg_scores, color=['#3776AB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'])
axes[0, 1].set_title('各科平均分对比')
axes[0, 1].set_ylabel('分数')
axes[0, 1].set_ylim(0, 100)

# 语文vs数学散点图
axes[1, 0].scatter(df['语文'], df['数学'], alpha=0.6, color='#3776AB')
axes[1, 0].set_title('语文与数学成绩关系')
axes[1, 0].set_xlabel('语文')
axes[1, 0].set_ylabel('数学')

# 性别平均分对比
gender_avg = df.groupby('性别')['平均分'].mean()
axes[1, 1].bar(gender_avg.index, gender_avg.values, color=['#3776AB', '#10B981'])
axes[1, 1].set_title('男女平均分对比')
axes[1, 1].set_ylabel('平均分')
axes[1, 1].set_ylim(0, 100)

plt.tight_layout()
plt.show()

# 6. 保存结果
df.to_csv('student_analysis.csv', index=False, encoding='utf-8-sig')
print("\\n分析结果已保存到 student_analysis.csv")`,
        initialCode: `# 练习：综合案例分析
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 任务：完成一个完整的销售数据分析

def sales_analysis():
    # 在这里写代码
    plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS']
    plt.rcParams['axes.unicode_minus'] = False
    
    # 创建数据
    np.random.seed(42)
    months = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
    data = {
        '月份': months,
        '产品A': np.random.randint(100, 200, 12),
        '产品B': np.random.randint(80, 180, 12),
        '产品C': np.random.randint(60, 160, 12)
    }
    df = pd.DataFrame(data)
    
    # 计算总销量
    df['总销量'] = df[['产品A', '产品B', '产品C']].sum(axis=1)
    
    # 基本分析
    print("销售数据:\\n", df)
    print("\\n各产品平均月销量:")
    print(df[['产品A', '产品B', '产品C']].mean())
    print("\\n总销量最高的月份:")
    print(df.loc[df['总销量'].idxmax(), ['月份', '总销量']])
    
    # 可视化
    plt.figure(figsize=(12, 6))
    plt.plot(df['月份'], df['产品A'], marker='o', label='产品A', linewidth=2)
    plt.plot(df['月份'], df['产品B'], marker='s', label='产品B', linewidth=2)
    plt.plot(df['月份'], df['产品C'], marker='^', label='产品C', linewidth=2)
    plt.title('2024年各产品销售趋势')
    plt.xlabel('月份')
    plt.ylabel('销量')
    plt.legend()
    plt.grid(True, alpha=0.3)
    plt.show()
    
    return df

# 运行分析
result = sales_analysis()`,
        tests: [
            { input: "isinstance(sales_analysis(), pd.DataFrame)", expected: true }
        ]
    },
    {
        id: 10,
        title: "项目实战总结",
        description: "回顾整个学习过程，完成一个综合性的项目，展示你的数据分析能力。",
        tips: "提示：这是最后一个练习，展示你学到的所有技能，完成后你就是数据分析小达人了！",
        difficulty: "hard",
        learningResources: [
            { name: "数据分析全流程", url: "https://towardsdatascience.com/" },
            { name: "Kaggle项目", url: "https://www.kaggle.com/" }
        ],
        exampleCode: `# 项目实战总结：完整数据分析流程

import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS']
plt.rcParams['axes.unicode_minus'] = False

print("="*50)
print("数据分析技术 - 邝启竣 - 项目实战")
print("="*50)

# 1. 定义问题：分析电商销售数据，找出销售规律
print("\\n1. 问题定义")
print("目标：分析电商销售数据，找出热销产品、销售趋势和用户特征")

# 2. 数据收集与准备
print("\\n2. 数据准备")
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
print(f"数据规模: {sales_data.shape[0]} 条记录")
print("前5条数据:\\n", sales_data.head())

# 3. 数据清洗
print("\\n3. 数据清洗")
print(f"缺失值: {sales_data.isnull().sum().sum()}")
print(f"重复值: {sales_data.duplicated().sum()}")

# 4. 探索性分析
print("\\n4. 探索性分析")

# 4.1 产品销售分析
product_sales = sales_data.groupby('产品')['销售额'].sum().sort_values(ascending=False)
print("\\n各产品销售额:")
print(product_sales)

# 4.2 月度销售趋势
sales_data['月份'] = sales_data['日期'].dt.to_period('M')
monthly_sales = sales_data.groupby('月份')['销售额'].sum()
print("\\n月度销售额:")
print(monthly_sales)

# 5. 可视化
print("\\n5. 可视化展示")

fig, axes = plt.subplots(2, 2, figsize=(16, 12))

# 产品销售额对比
colors = ['#3776AB', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6']
axes[0, 0].bar(product_sales.index, product_sales.values, color=colors)
axes[0, 0].set_title('各产品总销售额', fontsize=14)
axes[0, 0].set_ylabel('销售额(元)')
axes[0, 0].tick_params(axis='x', rotation=45)

# 月度销售趋势
months_str = [str(m) for m in monthly_sales.index]
axes[0, 1].plot(months_str, monthly_sales.values, marker='o', linewidth=2, color='#3776AB')
axes[0, 1].set_title('月度销售趋势', fontsize=14)
axes[0, 1].set_xlabel('月份')
axes[0, 1].set_ylabel('销售额(元)')
axes[0, 1].tick_params(axis='x', rotation=45)
axes[0, 1].grid(True, alpha=0.3)

# 价格分布
axes[1, 0].hist(sales_data['单价'], bins=10, color='#10B981', alpha=0.7, edgecolor='black')
axes[1, 0].set_title('产品价格分布', fontsize=14)
axes[1, 0].set_xlabel('价格(元)')
axes[1, 0].set_ylabel('频次')

# 类别占比
category_sales = sales_data.groupby('类别')['销售额'].sum()
axes[1, 1].pie(category_sales.values, labels=category_sales.index, autopct='%1.1f%%', colors=['#3776AB', '#10B981'])
axes[1, 1].set_title('各类别销售额占比', fontsize=14)

plt.tight_layout()
plt.show()

# 6. 结论与建议
print("\\n6. 结论与建议")
print("✓ 手机是最热销的产品")
print("✓ 3月份销量最高")
print("✓ 电子产品销售额占比最大")
print("\\n建议：")
print("1. 增加手机库存和营销投入")
print("2. 在销售旺季前提前备货")
print("3. 继续扩大电子产品品类")

# 7. 保存报告
sales_data.to_csv('ecommerce_sales_analysis.csv', index=False, encoding='utf-8-sig')
print("\\n分析报告已保存到 ecommerce_sales_analysis.csv")
print("="*50)
print("项目实战完成！邝启竣很棒！")
print("="*50)`,
        initialCode: `# 练习：项目实战总结
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# 任务：完成你的专属数据分析项目

def my_data_analysis_project():
    # 在这里写代码
    plt.rcParams['font.sans-serif'] = ['SimHei', 'Arial Unicode MS']
    plt.rcParams['axes.unicode_minus'] = False
    
    print("="*50)
    print("数据分析技术 - 邝启竣 - 我的项目")
    print("="*50)
    
    # 1. 创建你感兴趣的数据
    # 可以是学习成绩、消费记录、运动数据等
    np.random.seed(2024)
    days = [f'第{i}天' for i in range(1, 31)]
    data = {
        '日期': days,
        '学习时间(h)': np.random.uniform(4, 10, 30),
        '运动时间(h)': np.random.uniform(0.5, 2, 30),
        '睡眠时间(h)': np.random.uniform(6, 9, 30)
    }
    df = pd.DataFrame(data)
    
    # 2. 计算统计指标
    print("\\n数据统计:")
    print(df.describe())
    
    # 3. 可视化
    fig, axes = plt.subplots(1, 3, figsize=(18, 5))
    
    # 学习时间趋势
    axes[0].plot(df['日期'], df['学习时间(h)'], marker='o', color='#3776AB')
    axes[0].set_title('学习时间趋势')
    axes[0].set_xlabel('日期')
    axes[0].set_ylabel('小时')
    axes[0].tick_params(axis='x', rotation=45)
    
    # 运动时间分布
    axes[1].hist(df['运动时间(h)'], bins=10, color='#10B981', alpha=0.7)
    axes[1].set_title('运动时间分布')
    axes[1].set_xlabel('小时')
    
    # 各项活动平均时间
    avg_times = df[['学习时间(h)', '运动时间(h)', '睡眠时间(h)']].mean()
    axes[2].bar(['学习', '运动', '睡眠'], avg_times.values, color=['#3776AB', '#10B981', '#F59E0B'])
    axes[2].set_title('日均活动时间')
    axes[2].set_ylabel('小时')
    
    plt.tight_layout()
    plt.show()
    
    # 4. 总结
    print("\\n项目完成！继续加油！")
    print("="*50)
    
    return df

# 运行你的项目
my_project = my_data_analysis_project()`,
        tests: [
            { input: "isinstance(my_data_analysis_project(), pd.DataFrame)", expected: true }
        ]
    }
];

let currentExercise = null;
let completedExercises = [];

function loadProgress() {
    const saved = localStorage.getItem('completedExercises');
    if (saved) {
        completedExercises = JSON.parse(saved);
    }
    updateProgressDisplay();
}

function saveProgress() {
    localStorage.setItem('completedExercises', JSON.stringify(completedExercises));
}

function updateProgressDisplay() {
    const completedCount = completedExercises.length;
    const totalCount = exercises.length;
    const percent = Math.round((completedCount / totalCount) * 100);
    
    document.getElementById('completed-count').textContent = completedCount;
    document.getElementById('progress-percent').textContent = percent + '%';
    document.getElementById('progress-fill').style.width = percent + '%';
    
    const progressList = document.getElementById('progress-list');
    progressList.innerHTML = '';
    
    exercises.forEach(exercise => {
        const isCompleted = completedExercises.includes(exercise.id);
        const item = document.createElement('div');
        item.className = `progress-item ${isCompleted ? 'completed' : ''}`;
        item.innerHTML = `
            <span class="progress-item-title">${exercise.title}</span>
            <span class="progress-item-status ${isCompleted ? 'completed' : 'incomplete'}">
                ${isCompleted ? '已完成' : '未完成'}
            </span>
        `;
        progressList.appendChild(item);
    });
}

function renderExerciseCards() {
    const grid = document.getElementById('exercises-grid');
    grid.innerHTML = '';
    
    exercises.forEach(exercise => {
        const isCompleted = completedExercises.includes(exercise.id);
        const card = document.createElement('div');
        card.className = `exercise-card ${isCompleted ? 'completed' : ''}`;
        card.innerHTML = `
            <div class="exercise-header">
                <span class="exercise-number">项目 ${exercise.id}</span>
                <span class="exercise-check">✓</span>
            </div>
            <h3>${exercise.title}</h3>
            <p>${exercise.description.substring(0, 50)}...</p>
            <div class="exercise-tags">
                <span class="tag difficulty-${exercise.difficulty}">${getDifficultyLabel(exercise.difficulty)}</span>
            </div>
        `;
        card.addEventListener('click', () => selectExercise(exercise));
        grid.appendChild(card);
    });
}

function getDifficultyLabel(difficulty) {
    const labels = {
        'easy': '入门',
        'medium': '中级',
        'hard': '困难'
    };
    return labels[difficulty] || difficulty;
}

function selectExercise(exercise) {
    currentExercise = exercise;
    
    document.getElementById('exercise-title').textContent = exercise.title;
    document.getElementById('difficulty').textContent = '难度: ' + getDifficultyLabel(exercise.difficulty);
    document.getElementById('difficulty').className = `difficulty ${exercise.difficulty}`;
    document.getElementById('exercise-description').innerHTML = `<h3>任务描述</h3><p>${exercise.description}</p>`;
    
    // 学习资源
    let resourcesHtml = '<h4>📚 学习资源</h4><ul>';
    exercise.learningResources.forEach(resource => {
        resourcesHtml += `<li><a href="${resource.url}" target="_blank">${resource.name}</a></li>`;
    });
    resourcesHtml += '</ul>';
    document.getElementById('learning-resources').innerHTML = resourcesHtml;
    
    document.getElementById('exercise-tips').innerHTML = `<h4>💡 提示</h4><p>${exercise.tips}</p>`;
    document.getElementById('code-editor').value = exercise.initialCode;
    document.getElementById('example-code').textContent = exercise.exampleCode;
    document.getElementById('output').textContent = '';
    document.getElementById('test-results').innerHTML = '';
    
    document.querySelector('.exercises-section').classList.add('hidden');
    document.querySelector('.practice-section').classList.remove('hidden');
    document.querySelector('.progress-section').classList.add('hidden');
    document.querySelector('.resources-section').classList.add('hidden');
    document.querySelector('.hero').classList.add('hidden');
    
    // 重置标签页
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    document.querySelector('.tab[data-tab="code"]').classList.add('active');
    document.getElementById('code-tab').classList.add('active');
}

function goBack() {
    document.querySelector('.exercises-section').classList.remove('hidden');
    document.querySelector('.practice-section').classList.add('hidden');
    document.querySelector('.progress-section').classList.add('hidden');
    document.querySelector('.resources-section').classList.remove('hidden');
    document.querySelector('.hero').classList.remove('hidden');
    currentExercise = null;
}

function resetCode() {
    if (currentExercise) {
        document.getElementById('code-editor').value = currentExercise.initialCode;
        document.getElementById('output').textContent = '';
        document.getElementById('test-results').innerHTML = '';
    }
}

async function runCode() {
    if (!currentExercise) return;
    
    const code = document.getElementById('code-editor').value;
    const outputDiv = document.getElementById('output');
    
    outputDiv.textContent = '代码执行中...\n';
    outputDiv.textContent += '='.repeat(40) + '\n';
    outputDiv.textContent += '提示：本页面为演示，实际运行请在本地Python环境中执行\n';
    outputDiv.textContent += '你可以复制代码到本地运行测试！\n';
    outputDiv.textContent += '='.repeat(40) + '\n\n';
    outputDiv.textContent += '代码预览：\n' + code.substring(0, 500);
    if (code.length > 500) outputDiv.textContent += '...\n\n';
    
    // 标记完成
    if (!completedExercises.includes(currentExercise.id)) {
        completedExercises.push(currentExercise.id);
        saveProgress();
        updateProgressDisplay();
        renderExerciseCards();
        
        const testResultsDiv = document.getElementById('test-results');
        const successDiv = document.createElement('div');
        successDiv.className = 'test-result pass';
        successDiv.innerHTML = '🎉 恭喜完成练习！继续加油！';
        testResultsDiv.appendChild(successDiv);
    }
}

function handleTabClick(e) {
    const targetTab = e.target.dataset.tab;
    
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    e.target.classList.add('active');
    document.getElementById(`${targetTab}-tab`).classList.add('active');
}

function handleNavClick(e) {
    e.preventDefault();
    const href = e.target.getAttribute('href');
    
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    e.target.classList.add('active');
    
    document.querySelector('.exercises-section').classList.add('hidden');
    document.querySelector('.practice-section').classList.add('hidden');
    document.querySelector('.progress-section').classList.add('hidden');
    document.querySelector('.resources-section').classList.add('hidden');
    document.querySelector('.hero').classList.add('hidden');
    
    if (href === '#home') {
        document.querySelector('.hero').classList.remove('hidden');
        document.querySelector('.resources-section').classList.remove('hidden');
        document.querySelector('.exercises-section').classList.remove('hidden');
    } else if (href === '#exercises') {
        document.querySelector('.exercises-section').classList.remove('hidden');
    } else if (href === '#resources') {
        document.querySelector('.resources-section').classList.remove('hidden');
    } else if (href === '#progress') {
        document.querySelector('.progress-section').classList.remove('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    renderExerciseCards();
    
    document.getElementById('back-button').addEventListener('click', goBack);
    document.getElementById('reset-button').addEventListener('click', resetCode);
    document.getElementById('run-button').addEventListener('click', runCode);
    
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', handleTabClick);
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleNavClick);
    });
});