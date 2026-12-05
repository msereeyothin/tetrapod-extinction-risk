for (let i = 1; i <= 5; i++) {
  vegaEmbed(`#vis${i}`, `charts/visualization_${i}.json`, { actions: false, renderer: "canvas" });
}
