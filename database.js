const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, 'data');
const dataFile = path.join(dataDir, 'store.json');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, JSON.stringify({ applications: [], content: {} }, null, 2));
}

function readData() {
  const raw = fs.readFileSync(dataFile, 'utf8');
  return JSON.parse(raw);
}

function writeData(data) {
  fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

function getStore() {
  return readData();
}

function saveApplication(app) {
  const data = readData();
  data.applications.push({ ...app, id: Date.now().toString(), createdAt: new Date().toISOString() });
  writeData(data);
  return data.applications[data.applications.length - 1];
}

function saveContent(content) {
  const data = readData();
  data.content = { ...data.content, ...content };
  writeData(data);
  return data.content;
}

function getApplications() {
  return readData().applications;
}

function getContent() {
  return readData().content;
}

module.exports = {
  getStore,
  saveApplication,
  saveContent,
  getApplications,
  getContent,
};
