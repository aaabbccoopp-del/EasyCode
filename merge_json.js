const fs = require('fs');

try {
  const part1 = JSON.parse(fs.readFileSync('frontend-basics_part1.json', 'utf8'));
  const part2 = JSON.parse(fs.readFileSync('frontend-basics_part2.json', 'utf8'));
  const merged = [...part1, ...part2];
  fs.writeFileSync('frontend-basics.json', JSON.stringify(merged, null, 2), 'utf8');
  console.log('Files merged successfully into frontend-basics.json');
} catch (error) {
  console.error('Error merging JSON files:', error);
  process.exit(1);
}
