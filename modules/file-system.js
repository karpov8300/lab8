const fs = require('fs').promises;
const path = require('path');

async function writeFile(filePath, data) {
  try {
    await fs.writeFile(filePath, data, 'utf8');
    return true;
  } catch (error) {
    throw error;
  }
}

async function readFile(filePath) {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return data;
  } catch (error) {
    throw error;
  }
}

async function updateFile(filePath, newData) {
  try {
    await fs.writeFile(filePath, newData, 'utf8');
    return true;
  } catch (error) {
    throw error;
  }
}

async function deleteFile(filePath) {
  try {
    await fs.unlink(filePath);
    return true;
  } catch (error) {
    throw error;
  }
}

async function cleanFile(filePath) {
  try {
    let data = await fs.readFile(filePath, 'utf8');
    data = data.toLowerCase().replace(/\d/g, '');
    await fs.writeFile(filePath, data, 'utf8');
    return data;
  } catch (error) {
    throw error;
  }
}

async function copyFile(source, destination) {
  try {
    const data = await fs.readFile(source, 'utf8');
    await fs.writeFile(destination, data, 'utf8');
    return true;
  } catch (error) {
    throw error;
  }
}

async function createFolder(folderPath) {
  try {
    await fs.mkdir(folderPath, { recursive: true });
    return true;
  } catch (error) {
    throw error;
  }
}

async function deleteFolder(folderPath) {
  try {
    await fs.rmdir(folderPath, { recursive: true });
    return true;
  } catch (error) {
    throw error;
  }
}

async function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = await fs.readdir(dirPath);
  
  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    const stat = await fs.stat(fullPath);
    
    if (stat.isDirectory()) {
      if (!['node_modules', '.git', '.vscode'].includes(file)) {
        await getAllFiles(fullPath, arrayOfFiles);
      }
    } else {
      if (!file.startsWith('.') && !['package-lock.json'].includes(file)) {
        arrayOfFiles.push(fullPath);
      }
    }
  }
  
  return arrayOfFiles;
}

async function cleanProject(dirPath = '.') {
  const files = await fs.readdir(dirPath);
  
  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    const stat = await fs.stat(fullPath);
    
    if (['node_modules', '.git', '.vscode'].includes(file)) {
      continue;
    }
    
    if (stat.isDirectory()) {
      await cleanProject(fullPath);
      await fs.rmdir(fullPath);
    } else {
      if (!file.startsWith('.') && file !== 'package.json') {
        await fs.unlink(fullPath);
      }
    }
  }
}

module.exports = {
  writeFile,
  readFile,
  updateFile,
  deleteFile,
  cleanFile,
  copyFile,
  createFolder,
  deleteFolder,
  getAllFiles,
  cleanProject
};