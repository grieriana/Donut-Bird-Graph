//Using the basic donut example
let donutData;

async function setup() {
  createCanvas(800, 450);

  
  donutData = await tableToDataFrame('data/donut_data.csv', ',', 'header');
}

function draw() {
  background(255);

  // if data is not present
  if (!donutData || !donutData.rows || donutData.rows.length === 0) {
    fill(20);
    noStroke();
    textSize(16);
    textAlign(CENTER, CENTER);
    text('Loading UK bird data...', width / 2, height / 2);
    return;
  }

  // reset hover state each loop
  p5.prototype.chart.hoverState.active = false;

  pie(donutData, {
    label: 'label',
    value: 'value',
    title: 'The affects of light pollution on birds',
    subtitle: 'Birds most heard around street lights',
    style: 'donut',
    tooltipColumns: [
      { col: 'label', label: 'Bird Species' },
      { col: 'value', label: 'Count / Share' },
    ]
  });

  let hover = p5.prototype.chart.hoverState;

  if (hover.active && hover.content && hover.content.length > 0) {
    fill(20);
    noStroke();
    textSize(14);
    textAlign(LEFT, BOTTOM);
    text(hover.content.join(' | '), 20, height - 15);
  }
}