# Utils 工具函数库

本项目的工具函数库，提供了丰富的工具函数来简化开发工作。所有函数都使用 TypeScript 编写，提供完整的类型支持。

## 快速开始

```typescript
// 推荐的导入方式 - 按需导入（从主入口）
import { toFormData, clearObj, formatDate, useMessage } from '@/utils';

// 或者按模块导入（推荐）
import { toFormData, clearObj } from '@/utils/common/object';
import { useMessage } from '@/utils/browser/ui';

// 或者按分类导入
import { Common, Browser } from '@/utils';
const formData = Common.toFormData(data);
const message = Browser.useMessage();
```

## 📁 目录结构

新的工具库采用分类文件夹结构，更清晰易维护：

```
utils/
├── common/           # 通用工具
├── browser/          # 浏览器环境相关
├── app/              # 应用相关
├── micro/            # 微前端相关
├── dev/              # 开发工具
└── index.ts          # 主入口
```

### 📂 模块分类

| 分类 | 模块 | 说明 | 主要功能 |
|------|------|------|----------|
| **common/** | 通用工具 | 跨平台通用功能 |  |
| | `object.ts` | 对象处理 | 对象转换、清理、属性操作 |
| | `string.ts` | 字符串处理 | 格式化、生成、转换、清理 |
| | `math.ts` | 数学计算 | 安全运算、百分比、格式化 |
| | `date.ts` | 日期时间 | 格式化、范围计算、相对时间 |
| | `array.ts` | 数组处理 | 数据转换、随机选择、求和 |
| | `validator.ts` | 数据验证 | 手机号、邮箱验证 |
| **browser/** | 浏览器工具 | 浏览器环境专用 |  |
| | `dom.ts` | DOM 操作 | 滚动、下载、复制、全屏 |
| | `ui.ts` | UI 交互 | 消息提示、确认框 |
| | `emitter.ts` | 事件发射器 | 组件间通信 |
| **app/** | 应用工具 | 应用级配置管理 |  |
| | `config.ts` | 应用配置 | 环境变量、页面管理 |
| | `auth.ts` | 认证管理 | 用户登录、权限验证 |
| | `constants.ts` | 常量定义 | 应用常量、枚举值 |
| **micro/** | 微前端工具 | 微前端架构支持 |  |
| | `params.ts` | 参数管理 | 微应用参数传递 |
| | `router.ts` | 路由管理 | 微应用路由控制 |
| | `state.ts` | 状态管理 | 微应用状态同步 |
| | `helper.ts` | 路由助手 | 路由工具函数 |
| **dev/** | 开发工具 | 开发环境专用 |  |
| | `tools.ts` | 开发工具 | 调试、性能监控 |
| | `conventions.ts` | 约定配置 | 开发规范、约定 |

---

## 🔧 对象处理工具 (object.ts)

### toFormData(object)
将对象转换为 FormData，支持文件、数组等复杂类型。

```typescript
const data = {
  name: 'John',
  age: 25,
  files: [file1, file2],
  avatar: fileObject
};

const formData = toFormData(data);
// 自动处理文件对象和数组
```

### clearObj(obj, options?)
清理对象中的空属性，支持灵活配置。

```typescript
const obj = {
  name: 'John',
  age: 0,
  email: '',
  skills: [],
  profile: {}
};

// 默认配置：保留数字0，移除空字符串、空数组、空对象
const cleaned = clearObj(obj);
// 结果: { name: 'John', age: 0 }

// 自定义配置
const cleaned2 = clearObj(obj, {
  removeEmptyString: false,  // 保留空字符串
  removeZero: true,         // 移除数字0
  removeEmptyArray: false,  // 保留空数组
  removeEmptyObject: false  // 保留空对象
});
```

### deepClearObj(obj, options?)
深度清理嵌套对象。

```typescript
const nestedObj = {
  user: {
    name: 'John',
    email: '',
    profile: {
      bio: '',
      skills: []
    }
  }
};

const cleaned = deepClearObj(nestedObj);
// 递归清理所有嵌套对象
```

### isEmptyObject(obj)
检查对象是否为空。

```typescript
isEmptyObject({});        // true
isEmptyObject([]);        // true
isEmptyObject({ a: 1 });  // false
```

### assignProps(source, target, excludeKeys?)
将源对象的属性赋值给目标对象，只更新已存在的属性。

```typescript
const source = { name: 'John', age: 25, email: 'john@example.com' };
const target = { name: '', age: 0 };

assignProps(source, target);
// target: { name: 'John', age: 25 }
// email 不会被添加因为 target 中没有这个属性
```

---

## 🎨 UI 交互工具 (ui.ts)

### useMessage(defaultMsg?)
消息提示工具。

```typescript
const msg = useMessage();

// 显示不同类型的消息
msg.success('操作成功');
msg.error('操作失败');
msg.warning('请注意');
msg.info('提示信息');

// 显示加载状态
msg.loading('正在处理...');
msg.destroyLoading(); // 关闭加载
```

### useMessageBox()
确认对话框工具。

```typescript
const msgBox = useMessageBox();

// 基础确认框
msgBox.confirm('确定要删除吗？', '删除确认')
  .then(() => console.log('用户确认'))
  .catch(() => console.log('用户取消'));

// 删除确认框（红色按钮）
msgBox.confirmDelete('此操作不可恢复')
  .then(() => console.log('确认删除'));

// 警告确认框
msgBox.confirmWarning('这是一个危险操作')
  .then(() => console.log('用户确认'));

// 输入框
msgBox.prompt('请输入名称', '输入', '默认值')
  .then(({ value }) => console.log('输入的值：', value));

// 信息提示
msgBox.alert('重要通知', '系统消息');
```

---

## 📝 字符串处理工具 (string.ts)

### formatFileSize(bytes)
格式化文件大小显示。

```typescript
formatFileSize(1024);      // "1 KB"
formatFileSize(1048576);   // "1 MB"
formatFileSize(1073741824); // "1 GB"
```

### generateId()
生成唯一ID。

```typescript
const id = generateId(); // "lkj39dk9"
```

### stripHtmlTags(html)
清理HTML标记，保留纯文本。

```typescript
stripHtmlTags('<p>Hello <b>World</b>!</p>'); // "Hello World!"
```

### truncateUrl(url, maxLength?, separator?)
截断长URL进行显示。

```typescript
const longUrl = 'https://example.com/very/long/path/to/resource';
truncateUrl(longUrl, 30); // "https://exampl......resource"
```

### replaceBreakLine(str, newStr?)
替换字符串末尾的换行符。

```typescript
replaceBreakLine('Hello\n', ' World'); // "Hello World"
```

### camelCaseToText(camelCase, separator?)
将驼峰命名转换为可读文本。

```typescript
camelCaseToText('firstName'); // "First Name"
camelCaseToText('firstName', '-'); // "First-Name"
```

### textToCamelCase(text, firstUpperCase?)
将文本转换为驼峰命名。

```typescript
textToCamelCase('first name'); // "firstName"
textToCamelCase('first name', true); // "FirstName"
```

---

## 🔢 数学计算工具 (math.ts)

### randomInt(min, max)
生成指定范围的随机整数。

```typescript
randomInt(1, 10); // 1到10之间的随机整数
```

### toPercentNumber(value, scale?)
转换为百分比数值。

```typescript
toPercentNumber(0.235, 2); // "23.50"
toPercentNumber(0.5);      // "50.0"
```

### percentage(value, allowNull?, emptyChar?)
格式化为百分比字符串。

```typescript
percentage(0.235);        // "23.5%"
percentage(null, true);   // ""
percentage(null, false);  // "-"
```

### safeAdd / safeSubtract / safeMultiply / safeDivide
安全的数学运算，避免浮点数精度问题。

```typescript
safeAdd(0.1, 0.2);        // 0.3 (而不是 0.30000000000000004)
safeSubtract(1.0, 0.9);   // 0.1
safeMultiply(0.2, 0.3);   // 0.06
safeDivide(0.3, 0.1);     // 3
```

### formatNumber(value, decimals?, separator?)
数字格式化，添加千分位分隔符。

```typescript
formatNumber(12345.6789);        // "12,345.68"
formatNumber(12345.6789, 1);     // "12,345.7"
formatNumber(12345.6789, 2, ' '); // "12 345.68"
```

### calculateRatio(numerator, denominator, scale?)
计算两个数的比例。

```typescript
calculateRatio(3, 4);    // 0.75
calculateRatio(1, 3, 3); // 0.333
```

### calculateAverage(numbers, scale?)
计算平均值。

```typescript
calculateAverage([1, 2, 3, 4, 5]); // 3
calculateAverage([1.1, 2.2, 3.3]); // 2.2
```

---

## 📅 日期时间工具 (date.ts)

### formatDate(date, format?)
格式化日期。

```typescript
formatDate(new Date());                    // "2024-01-15"
formatDate(new Date(), 'YYYY/MM/DD');     // "2024/01/15"
formatDate(new Date(), 'MM-DD HH:mm');    // "01-15 14:30"
```

### formatDateTime(date, format?)
格式化日期时间。

```typescript
formatDateTime(new Date()); // "2024-01-15 14:30:25"
```

### getRelativeTime(date, baseDate?)
获取相对时间描述。

```typescript
getRelativeTime(new Date(Date.now() - 60000));    // "1分钟前"
getRelativeTime(new Date(Date.now() - 3600000));  // "1小时前"
getRelativeTime(new Date(Date.now() - 86400000)); // "1天前"
```

### isToday / isYesterday / isTomorrow
日期判断。

```typescript
isToday(new Date());                           // true
isYesterday(new Date(Date.now() - 86400000)); // true
isTomorrow(new Date(Date.now() + 86400000));  // true
```

### getWeekRange / getMonthRange / getYearRange
获取时间范围。

```typescript
getWeekRange(new Date());  // { start: "2024-01-15", end: "2024-01-21" }
getMonthRange(new Date()); // { start: "2024-01-01", end: "2024-01-31" }
getYearRange(new Date());  // { start: "2024-01-01", end: "2024-12-31" }
```

### getMonths(startMonth, count, way?)
生成月份序列。

```typescript
getMonths('2024-01', 3);           // ["2024-01", "2024-02", "2024-03"]
getMonths('2024-01', 3, 'subtract'); // ["2024-01", "2023-12", "2023-11"]
```

---

## 🌐 DOM 操作工具 (dom.ts)

### openNewWindow(url)
在新窗口打开URL。

```typescript
openNewWindow('https://example.com');
```

### downloadURI(uri, name)
下载文件。

```typescript
downloadURI('data:text/plain;charset=utf-8,Hello World', 'hello.txt');
```

### downloadText / downloadJSON
下载文本或JSON数据。

```typescript
downloadText('Hello World', 'hello.txt');
downloadJSON({ name: 'John', age: 25 }, 'data.json');
```

### copyToClipboard(text)
复制文本到剪贴板。

```typescript
copyToClipboard('Hello World')
  .then(() => console.log('复制成功'))
  .catch(err => console.error('复制失败', err));
```

### scrollBottom / scrollTop / scrollTo
滚动操作。

```typescript
const element = document.querySelector('.container');
scrollBottom(element, 'smooth');  // 平滑滚动到底部
scrollTop(element, 'smooth');     // 平滑滚动到顶部
scrollTo(element, 100, 0, 'smooth'); // 滚动到指定位置
```

### isElementInViewport(element, threshold?)
检查元素是否在视口中。

```typescript
isElementInViewport('.my-element');      // 完全在视口中
isElementInViewport('.my-element', 0.5); // 50%在视口中
```

### viewImages(imageUrls)
预览图片。

```typescript
viewImages(['image1.jpg', 'image2.jpg', 'image3.jpg']);
```

---

## 📊 数组处理工具 (array.ts)

### randomElements(arr, count)
从数组中随机选择指定数量的元素。

```typescript
const colors = ['red', 'blue', 'green', 'yellow', 'purple'];
randomElements(colors, 3); // ['blue', 'yellow', 'red']
```

### objSum(arr, field)
计算数组对象的某个字段的总和。

```typescript
const items = [
  { name: 'Apple', price: 5 },
  { name: 'Banana', price: 3 },
  { name: 'Orange', price: 4 }
];
objSum(items, 'price'); // 12
```

### convertObjectToArray({item, excludeFields?, sortFun?})
将对象转换为数组格式。

```typescript
const obj = { name: 'John', age: 25, city: 'NYC' };
convertObjectToArray({ item: obj });
// [
//   { name: 'name', value: 'John' },
//   { name: 'age', value: 25 },
//   { name: 'city', value: 'NYC' }
// ]
```

---

## ✅ 验证工具 (validator.ts)

### checkMobile(value)
校验手机号格式。

```typescript
checkMobile('13812345678'); // true
checkMobile('12345678');    // false
```

### checkMail(value)
校验邮箱格式。

```typescript
checkMail('user@example.com'); // true
checkMail('invalid-email');    // false
```

---

---

## 📱 应用相关工具 (app.ts)

### getAppName()
获取应用名称。

```typescript
import { getAppName } from '@/utils/app/config';
// 或
import { getAppName } from '@/utils';

const appName = getAppName(); // 从环境变量 VITE_APP_NAME 获取应用名称
```

### getAppVersion()
获取应用版本号。

```typescript
const version = getAppVersion(); // 从环境变量 VITE_APP_VERSION 获取版本号
```

### getBuildEnv() / isDevelopment() / isProduction() / isStaging()
环境判断工具。

```typescript
const env = getBuildEnv();        // 'development' | 'production' | 'staging'
const isDev = isDevelopment();    // true/false
const isProd = isProduction();    // true/false
const isStage = isStaging();      // true/false
```

### getApiBaseUrl()
获取API基础URL。

```typescript
const apiUrl = getApiBaseUrl(); // 从环境变量 VITE_API_BASE_URL 获取
```

### getEnvInfo()
获取所有环境信息。

```typescript
const envInfo = getEnvInfo();
// 返回: {
//   appName: string,
//   appVersion: string,
//   buildEnv: string,
//   apiBaseUrl: string,
//   isDevelopment: boolean,
//   isProduction: boolean,
//   isStaging: boolean,
//   baseUrl: string,
//   mode: string,
//   nodeEnv: string
// }
```

### setPageTitle(title, suffix?)
设置页面标题。

```typescript
setPageTitle('用户管理');           // "用户管理 - 应用名称"
setPageTitle('首页', '我的应用');    // "首页 - 我的应用"
```

### logAppInfo()
在开发环境下打印应用信息到控制台。

```typescript
logAppInfo(); // 只在开发环境下输出应用信息
```

### getCurrentUrl() / getCurrentPath()
获取当前页面信息。

```typescript
const fullUrl = getCurrentUrl();  // "https://example.com/users"
const path = getCurrentPath();    // "/users"
```

---

## 💡 使用技巧

1. **按需导入**：只导入你需要的函数，支持 tree-shaking
2. **类型支持**：所有函数都有完整的 TypeScript 类型定义
3. **错误处理**：数学运算函数避免了浮点数精度问题
4. **浏览器兼容**：DOM 操作函数处理了浏览器兼容性
5. **配置灵活**：`clearObj` 等函数提供了灵活的配置选项

## 📋 其他工具

### getQuery(dataQuery)
处理查询参数，特别处理日期范围（在 object.ts 中）。

```typescript
import { getQuery } from '@/utils/common/object';
// 或
import { getQuery } from '@/utils';

const queryData = {
  name: 'John',
  status: 'all',
  dateRange: ['2024-01-01', '2024-01-31']
};

const processedQuery = getQuery(queryData);
// 结果: {
//   name: 'John',
//   startDate: '2024-01-01',
//   endDate: '2024-01-31'
// }
// 注意：status: 'all' 被移除，dateRange 被转换为 startDate 和 endDate
```
