#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));

const dirs = ['lib/module', 'lib/typescript'];

for (const dir of dirs) {
  const filePath = path.join(root, dir, 'package.json');
  if (!fs.existsSync(filePath)) {
    console.warn(`Skipping ${filePath} (not found)`);
    continue;
  }
  const json = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  json.name = pkg.name;
  json.version = pkg.version;
  fs.writeFileSync(filePath, JSON.stringify(json, null, 2) + '\n');
  console.log(`✔ Injected name/version into ${dir}/package.json`);
}
