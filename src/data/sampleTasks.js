// Sample tasks shown on first launch so the board doesn't start empty.
// They are saved to LocalStorage after the first visit and can be
// edited or deleted like any other task.
export const sampleTasks = [
  {
    id: "sample-1",
    title: "Fix player clipping through cave walls",
    description:
      "The player model clips through the east cave wall when dashing at an angle. Likely a collider size issue on the tilemap layer.",
    category: "Bug",
    priority: "High",
    status: "In Progress",
    createdAt: "2026-06-28T10:15:00.000Z",
  },
  {
    id: "sample-2",
    title: "Add double jump ability",
    description:
      "Unlocked after the Sky Temple. Needs new animation frames, coyote-time tuning, and an accessibility toggle in settings.",
    category: "Feature",
    priority: "Medium",
    status: "Not Started",
    createdAt: "2026-06-29T14:30:00.000Z",
  },
  {
    id: "sample-3",
    title: "Block out the Frostpeak Village map",
    description:
      "Greybox layout for the village hub: shop area, inn, quest board, and two exits toward the mountain pass.",
    category: "Map Design",
    priority: "Medium",
    status: "In Progress",
    createdAt: "2026-06-30T09:00:00.000Z",
  },
  {
    id: "sample-4",
    title: "Rebalance the Ember Golem boss fight",
    description:
      "Second phase is too punishing for new players. Reduce fireball frequency and add a wind-up telegraph before the slam attack.",
    category: "Gameplay",
    priority: "High",
    status: "Testing",
    createdAt: "2026-07-01T16:45:00.000Z",
  },
  {
    id: "sample-5",
    title: "Redesign the health bar",
    description:
      "Replaced the plain red bar with segmented hearts that flash briefly when the player takes damage.",
    category: "UI",
    priority: "Low",
    status: "Done",
    createdAt: "2026-06-25T11:20:00.000Z",
  },
  {
    id: "sample-6",
    title: "Playtest the tutorial with new players",
    description:
      "Run three fresh players through the first 10 minutes. Note where they get stuck and whether the wall-jump prompt is clear.",
    category: "Testing",
    priority: "Medium",
    status: "Not Started",
    createdAt: "2026-07-02T13:10:00.000Z",
  },
  {
    id: "sample-7",
    title: "Implement save slots",
    description:
      "Support three save slots with level thumbnails and total playtime. Web builds persist through LocalStorage.",
    category: "Feature",
    priority: "High",
    status: "In Progress",
    createdAt: "2026-07-03T08:05:00.000Z",
  },
  {
    id: "sample-8",
    title: "Fix typo on the pause menu",
    description: 'The "Contiune" button should read "Continue". Quick win.',
    category: "Bug",
    priority: "Low",
    status: "Done",
    createdAt: "2026-06-26T17:55:00.000Z",
  },
];
