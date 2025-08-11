export function checkBudgetLimit(project, resources) {
  const totalCost = resources.reduce((sum, res) => sum + (res.hourlyRate * res.hoursAllocated), 0);
  return {
    totalCost,
    exceeds: totalCost > project.budget,
    nearLimit: totalCost >= project.budget * 0.9
  };
}

export function matchResources(project, allResources) {
  return allResources.filter(r => 
    project.requiredSkills.every(skill => r.skills.includes(skill)) &&
    r.availableHours > 0
  );
}
