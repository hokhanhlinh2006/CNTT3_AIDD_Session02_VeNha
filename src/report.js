const { todayLocal } = require('./filters');

function isValidDateString(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(0);
  date.setFullYear(year, month - 1, day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
  );
}

function normalizeAssignee(assignee) {
  if (typeof assignee !== 'string') {
    return 'Chưa giao';
  }
  const trimmed = assignee.trim();
  return trimmed === '' ? 'Chưa giao' : trimmed;
}

/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const today = todayLocal(now);
  const counts = {};
  for (const task of tasks) {
    if (task.done === true || !isValidDateString(task.due) || task.due >= today) {
      continue;
    }
    const assignee = normalizeAssignee(task.assignee);
    counts[assignee] = (Object.prototype.hasOwnProperty.call(counts, assignee) ? counts[assignee] : 0) + 1;
  }
  return counts;
}
module.exports = { countOverdueByAssignee };
