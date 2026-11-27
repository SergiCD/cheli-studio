// Convierte una palabra a contornos SVG con CoreText (respeta el kerning de la fuente).
// Uso: swift palabra-a-svg.swift <fuente.woff2> <palabra> <peso wght> <salida.svg>
import Foundation
import CoreText

let a = CommandLine.arguments
let data = try! Data(contentsOf: URL(fileURLWithPath: a[1])) as CFData
let desc = (CTFontManagerCreateFontDescriptorsFromData(data) as! [CTFontDescriptor])[0]
let wght = Double(a[3])!
// Eje variable de peso: 'wght' = 0x77676874
let varDesc = CTFontDescriptorCreateCopyWithAttributes(desc, [kCTFontVariationAttribute: [0x77676874: wght]] as CFDictionary)
let font = CTFontCreateWithFontDescriptor(varDesc, 1000, nil)
let attr = NSAttributedString(string: a[2], attributes: [NSAttributedString.Key(kCTFontAttributeName as String): font])
let line = CTLineCreateWithAttributedString(attr)
let path = CGMutablePath()
for run in CTLineGetGlyphRuns(line) as! [CTRun] {
  let n = CTRunGetGlyphCount(run)
  var glyphs = [CGGlyph](repeating: 0, count: n), pos = [CGPoint](repeating: .zero, count: n)
  CTRunGetGlyphs(run, CFRange(location: 0, length: n), &glyphs)
  CTRunGetPositions(run, CFRange(location: 0, length: n), &pos)
  for i in 0..<n { if let g = CTFontCreatePathForGlyph(font, glyphs[i], nil) { path.addPath(g, transform: CGAffineTransform(translationX: pos[i].x, y: pos[i].y)) } }
}
let b = path.boundingBoxOfPath
var d = ""
let f = { (p: CGPoint) in String(format: "%.1f %.1f", p.x - b.minX, b.maxY - p.y) }
path.applyWithBlock { e in
  let el = e.pointee
  switch el.type {
  case .moveToPoint: d += "M\(f(el.points[0]))"
  case .addLineToPoint: d += "L\(f(el.points[0]))"
  case .addQuadCurveToPoint: d += "Q\(f(el.points[0])) \(f(el.points[1]))"
  case .addCurveToPoint: d += "C\(f(el.points[0])) \(f(el.points[1])) \(f(el.points[2]))"
  case .closeSubpath: d += "Z"
  @unknown default: break
  }
}
let svg = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 \(Int(b.width.rounded(.up))) \(Int(b.height.rounded(.up)))\"><path d=\"\(d)\"/></svg>\n"
try! svg.write(toFile: a[4], atomically: true, encoding: .utf8)
print(a[2], Int(b.width), Int(b.height))
