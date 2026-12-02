import containers from './part1-input.json' with { type: 'json' };

const containerMap: Record<number, number> = {};

for (const container of containers) {
  containerMap[container] = (containerMap[container] || 0) + 1;
}

const sortedContainerMap = Object.entries(containerMap).sort(
  ([a], [b]) => Number(containerMap[a]) - Number(containerMap[b]),
);

const mostCommonContainerIds = sortedContainerMap
  .slice(0, 3)
  .flatMap(([container, count]) => container);

console.log(
  mostCommonContainerIds.reduce(
    (product, container) => product * Number(container),
    1,
  ),
);
