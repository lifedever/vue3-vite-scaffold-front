import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * 生成版本信息文件
 */
async function generateVersion() {
  const now = new Date();
  
  // 格式化日期时间
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  };

  // 生成版本号（基于日期时间）
  const generateVersionNumber = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    
    return `${year}.${month}.${day}.${hours}${minutes}`;
  };

  // 读取package.json获取项目信息
  const packageJsonPath = path.resolve(__dirname, '../package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

  // 获取git信息（如果存在）
  let gitInfo = {};
  try {
    const { execSync } = await import('child_process');
    
    try {
      const branch = execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf8' }).trim();
      const commit = execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();
      const commitDate = execSync('git log -1 --format=%cd --date=iso', { encoding: 'utf8' }).trim();
      
      gitInfo = {
        branch,
        commit,
        commitDate: new Date(commitDate).toLocaleString('zh-CN')
      };
    } catch (gitError) {
      console.warn('无法获取Git信息:', gitError.message);
    }
  } catch (importError) {
    console.warn('无法导入child_process模块');
  }

  const versionInfo = {
    // 基本信息
    name: packageJson.name || 'Unknown',
    description: packageJson.description || '',
    packageVersion: packageJson.version || '1.0.0',
    
    // 构建信息
    buildVersion: generateVersionNumber(now),
    buildTime: formatDate(now),
    buildTimestamp: now.getTime(),
    buildEnvironment: process.env.NODE_ENV || 'development',
    
    // Git信息
    git: gitInfo,
    
    // 系统信息
    system: {
      nodeVersion: process.version,
      platform: process.platform,
      arch: process.arch
    }
  };

  // 输出目录
  const outputDir = path.resolve(__dirname, '../src/assets/generated');
  const outputFile = path.resolve(outputDir, 'version.json');

  // 确保目录存在
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // 写入版本信息文件
  fs.writeFileSync(outputFile, JSON.stringify(versionInfo, null, 2), 'utf8');
  
  console.log('✅版本信息生成成功:');
  console.log(`📦项目名称: ${versionInfo.name}`);
  console.log(`🏷️构建版本: ${versionInfo.buildVersion}`);
  console.log(`⏰构建时间: ${versionInfo.buildTime}`);
  console.log(`🌿Git分支: ${versionInfo.git.branch || 'N/A'}`);
  console.log(`📄文件位置: ${outputFile}`);
}

// 如果直接运行此脚本
if (import.meta.url === `file://${process.argv[1]}`) {
  generateVersion();
}

export default generateVersion; 