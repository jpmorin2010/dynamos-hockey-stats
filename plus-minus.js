function plusMinusImpact(strength, goalForTrackedTeam) {
  if (strength === 'even') return goalForTrackedTeam ? 'plus' : 'minus';
  if (strength === 'shorthanded' && goalForTrackedTeam) return 'plus';
  if (strength === 'powerplay' && !goalForTrackedTeam) return 'minus';
  return null;
}

if (typeof module !== 'undefined' && module.exports) module.exports = plusMinusImpact;
