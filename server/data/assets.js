// This array acts like our temporary storage.
// It resets whenever the server restarts.
const assets = [
  {
    id: 1,
    title: "Match Highlights Clip",
    description: "Official 30-second highlight clip from the final match.",
    assetType: "Video",
    platform: "YouTube",
    status: "Protected",
    sourceUrl: "https://example.com/highlights",
    notes: "Track reposts from unofficial fan pages.",
    lastCheckedAt: "2026-04-25"
  },
  {
    id: 2,
    title: "Team Celebration Photo",
    description: "Official media photo shared after the championship win.",
    assetType: "Image",
    platform: "Instagram",
    status: "Under Review",
    sourceUrl: "https://example.com/celebration-photo",
    notes: "Possible unauthorized reuse in sports blog articles.",
    lastCheckedAt: "2026-04-26"
  }
];

module.exports = assets;
