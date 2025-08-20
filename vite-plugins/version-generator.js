import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

/**
 * Vite插件：在构建时生成版本信息
 */
export function versionGeneratorPlugin() {
  return {
    name: 'version-generator',
    buildStart() {
      // 在构建开始时生成版本信息
      generateVersionInfo();
    }
  };
}

/**
 * 生成版本信息文件
 */
function generateVersionInfo() {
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
  const packageJsonPath = path.resolve(process.cwd(), 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

  // 获取git信息（如果存在）
  let gitInfo = {};
  try {
    const branch = execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf8' }).trim();
    const commit = execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();
    const commitDate = execSync('git log -1 --format=%cd --date=iso', { encoding: 'utf8' }).trim();
    
    gitInfo = {
      branch,
      commit,
      commitDate: new Date(commitDate).toLocaleString('zh-CN')
    };
  } catch (error) {
    console.warn('⚠️  无法获取Git信息:', error.message);
    gitInfo = {
      branch: 'unknown',
      commit: 'unknown',
      commitDate: 'unknown'
    };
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
    buildEnvironment: process.env.NODE_ENV || 'production',
    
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
  const outputDir = path.resolve(process.cwd(), 'src/assets/generated');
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
  
  return versionInfo;
} 