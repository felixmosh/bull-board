import type { AppQueue } from '@bull-board/api/typings/app';

export interface AppQueueTreeNode {
  name: string;
  queue?: AppQueue;
  children: AppQueueTreeNode[];
}

export function toTree(queues: AppQueue[], sort = false): AppQueueTreeNode {
  const root: AppQueueTreeNode = {
    name: 'root',
    children: [],
  };

  queues.forEach((queue) => {
    if (!queue.delimiter) {
      // If no delimiter, add as direct child to root
      root.children.push({
        name: queue.name,
        queue,
        children: [],
      });
      return;
    }

    const nameToSplit =
      queue.name.startsWith('{') && queue.name.endsWith('}') ? queue.name.slice(1, -1) : queue.name;
    const parts = nameToSplit.split(queue.delimiter);
    let currentLevel = root.children;

    parts.forEach((part, index) => {
      if (index === parts.length - 1) {
        currentLevel.push({ name: part, queue, children: [] });
        return;
      }

      let node = currentLevel.find((n) => n.name === part && !n.queue);

      if (!node) {
        node = { name: part, children: [] };
        currentLevel.push(node);
      }

      currentLevel = node.children;
    });
  });

  if (sort) {
    sortTree(root);
  }

  nestQueuesInOwnGroup(root);

  return root;
}

function nestQueuesInOwnGroup(node: AppQueueTreeNode): void {
  node.children
    .filter((child) => !child.queue)
    .forEach((group) => {
      const ownQueues = node.children.filter((child) => child.queue && child.name === group.name);

      nestQueuesInOwnGroup(group);
      node.children = node.children.filter((child) => !ownQueues.includes(child));
      group.children.unshift(...ownQueues.map((child) => ({ ...child, name: '^root' })));
    });
}

export function collectGroupPaths(node: AppQueueTreeNode, parentPath = ''): string[] {
  const paths: string[] = [];
  for (const child of node.children) {
    if (child.children.length > 0) {
      const path = parentPath ? `${parentPath}/${child.name}` : child.name;
      paths.push(path);
      paths.push(...collectGroupPaths(child, path));
    }
  }
  return paths;
}

function sortTree(node: AppQueueTreeNode): void {
  node.children.sort((a, b) => {
    const aIsGroup = a.children.length > 0;
    const bIsGroup = b.children.length > 0;

    // Groups first, then leaf queues
    if (aIsGroup !== bIsGroup) {
      return aIsGroup ? -1 : 1;
    }

    // Alphabetical within the same type
    return a.name.localeCompare(b.name);
  });

  node.children.forEach(sortTree);
}
