/* Motifs de fond ton sur ton, un par caftan. Chaque entrée : [largeur, hauteur, contenu SVG]. */
window.JOLYA_MOTIFS = (function () {
  var I = "#f6f1e8";
  var M = {
    nuit: [120, 120, "<path fill='" + I + "' d='M66 47A14 14 0 1 0 66 73A11 11 0 1 1 66 47Z'/><path fill='" + I + "' d='M6 -13A14 14 0 1 0 6 13A11 11 0 1 1 6 -13Z M126 107A14 14 0 1 0 126 133A11 11 0 1 1 126 107Z M6 107A14 14 0 1 0 6 133A11 11 0 1 1 6 107Z M126 -13A14 14 0 1 0 126 13A11 11 0 1 1 126 -13Z'/><g fill='" + I + "'><circle cx='30' cy='88' r='1.8'/><circle cx='92' cy='26' r='1.8'/><circle cx='24' cy='30' r='1.1'/><circle cx='98' cy='92' r='1.1'/></g>"],
    emeraude: [44, 44, "<g fill='" + I + "'><circle cx='11' cy='11' r='3'/><circle cx='33' cy='33' r='3'/><circle cx='33' cy='11' r='1.5'/><circle cx='11' cy='33' r='1.5'/></g>"],
    majorelle: [112, 112, "<g fill='none' stroke='" + I + "' stroke-width='1.6'><g transform='translate(56 56)'><ellipse rx='7' ry='17'/><ellipse rx='17' ry='7'/><ellipse rx='5' ry='12' transform='rotate(45)'/><ellipse rx='5' ry='12' transform='rotate(-45)'/><circle r='3.5'/></g><g transform='translate(0 0)'><ellipse rx='4' ry='10'/><ellipse rx='10' ry='4'/></g><g transform='translate(112 0)'><ellipse rx='4' ry='10'/><ellipse rx='10' ry='4'/></g><g transform='translate(0 112)'><ellipse rx='4' ry='10'/><ellipse rx='10' ry='4'/></g><g transform='translate(112 112)'><ellipse rx='4' ry='10'/><ellipse rx='10' ry='4'/></g></g>"],
    jade: [96, 144, "<g fill='none' stroke='" + I + "' stroke-width='1.6'><path d='M48 0C48 36 0 36 0 72S48 108 48 144M48 0C48 36 96 36 96 72S48 108 48 144'/><circle cx='48' cy='72' r='3'/></g>"],
    grenat: [128, 96, "<g fill='none' stroke='" + I + "' stroke-width='1.6' stroke-linecap='round'><path d='M0 48C16 48 20 20 40 20S60 48 64 48S84 76 104 76S124 48 128 48'/><path d='M40 20C30 20 28 34 38 34S46 24 40 24'/><path d='M104 76C114 76 116 62 106 62S98 72 104 72'/><path d='M64 48C64 40 72 36 76 42'/><path d='M0 48C0 56 -8 60 -12 54M128 48C128 56 120 60 116 54'/></g>"],
    fuchsia: [72, 48, "<g fill='none' stroke='" + I + "' stroke-width='1.5'><path d='M12 0V48M60 0V48'/><path d='M12 0L36 12L60 0M12 24L36 36L60 24M12 24L36 12L60 24M12 48L36 36L60 48'/></g><g fill='" + I + "'><circle cx='36' cy='12' r='2'/><circle cx='36' cy='36' r='2'/></g>"],
    safran: [64, 64, "<path d='M32 0L64 32L32 64L0 32Z' fill='none' stroke='" + I + "' stroke-width='1.5'/><path d='M32 24L40 32L32 40L24 32Z' fill='" + I + "'/><circle cx='0' cy='0' r='2.4' fill='" + I + "'/><circle cx='64' cy='0' r='2.4' fill='" + I + "'/><circle cx='0' cy='64' r='2.4' fill='" + I + "'/><circle cx='64' cy='64' r='2.4' fill='" + I + "'/>"],
    lilas: [48, 24, "<g fill='none' stroke='" + I + "' stroke-width='1.3'><path d='M0 24Q24 2 48 24'/><path d='M-24 12Q0 -10 24 12M24 12Q48 -10 72 12'/></g>"]
  };
  var out = {};
  Object.keys(M).forEach(function (k) {
    var m = M[k];
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' width='" + m[0] + "' height='" + m[1] + "' viewBox='0 0 " + m[0] + " " + m[1] + "'>" + m[2] + "</svg>";
    out[k] = { url: 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")', w: m[0], h: m[1] };
  });
  return out;
})();
