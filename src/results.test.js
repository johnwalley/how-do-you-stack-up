import results from './results.json';

const byYear = Map.groupBy(results, d => d.Year);
const seconds = time => {
  const [minutes, rest] = time.split(':');
  return 60 * minutes + Number(rest);
};

// Chart.jsx looks a crew up by position: values[finish - 1].
it.each([...byYear])('%i results are complete and in order', (year, crews) => {
  expect(crews.map(d => d.Finish)).toEqual(crews.map((d, i) => i + 1));

  crews.forEach((d, i) => {
    expect(d.Name).not.toBe('');
    expect(d.Time).toMatch(/^\d{2}:\d{2}\.\d$/);
    if (i > 0) {
      expect(seconds(d.Time)).toBeGreaterThanOrEqual(seconds(crews[i - 1].Time));
    }
  });
});
