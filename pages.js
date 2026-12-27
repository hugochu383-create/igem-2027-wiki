// [icon, English, 中文, [[route, English, 中文], …]]
const chapters = [
  ['book', 'Project', '项目', [
    ['description', 'Description', '项目介绍'],
    ['engineering', 'Engineering', '工程循环'],
    ['results', 'Results', '研究结果'],
    ['contribution', 'Contribution', '项目贡献'],
    ['implementation', 'Implementation', '实际应用']
  ]],
  ['flask', 'Wet Lab', '湿实验', [
    ['experiments', 'Experiments', '实验设计'],
    ['parts', 'Parts', '生物元件'],
    ['notebook', 'Notebook', '实验记录'],
    ['safety', 'Safety', '安全']
  ]],
  ['screen', 'Dry Lab', '干实验', [
    ['model', 'Model', '数学建模'],
    ['software', 'Software', '软件']
  ]],
  ['heart', 'Human Practices', '社会实践', [
    ['human-practices', 'Integrated HP', '综合社会实践'],
    ['education', 'Education', '科普教育'],
    ['inclusivity', 'Inclusivity', '包容性']
  ]],
  ['people', 'Team', '团队', [
    ['team', 'Members', '团队成员'],
    ['attributions', 'Attributions', '分工与贡献'],
    ['acknowledgements', 'Acknowledgements', '致谢']
  ]]
];

// Optional trusted HTML, keyed by route. Leave empty until the team submits copy.
// Example format: description: { en: ``, zh: `` }
const articles = {};
