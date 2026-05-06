function parseVoiceCommand(command) {
  const lower = command.toLowerCase();
  const match = lower.match(/(\w+)\s+(\d+\.?\d*)\s+(lunch|dinner|breakfast)/i);
  if (match) return { type: 'meal', messCode: match[1], count: parseFloat(match[2]), mealType: match[3] };
  if (lower.includes('bazar')) return { type: 'expense', category: 'bazar' };
  return null;
}
module.exports = parseVoiceCommand;