export function resemblance(before, after) {
  let best = { length: 0, before: 0, after: 0 };
  for (let left = 0; left < before.length; left += 1) {
    for (let right = 0; right < after.length; right += 1) {
      let length = 0;
      while (
        left + length < before.length &&
        before[left + length] === after[right + length]
      ) {
        length += 1;
      }
      if (length > best.length) {
        best = { length, before: left, after: right };
      }
    }
  }
  if (best.length < 2) {
    best = { length: 0, before: before.length, after: after.length };
  }
  return {
    removedStart: before.slice(0, best.before),
    addedStart: after.slice(0, best.after),
    shared: after.slice(best.after, best.after + best.length),
    removedEnd: before.slice(best.before + best.length),
    addedEnd: after.slice(best.after + best.length),
  };
}
