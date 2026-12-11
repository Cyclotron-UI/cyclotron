// Writes the Cyclotron Terminal.app profiles from the design tokens:
// cyclotron-dark.terminal and cyclotron-light.terminal in <out-dir>. The font
// is archived from what is installed: Berkeley Mono if present, else the
// system monospace font.
// Usage: swift terminal.swift <tokens.json> <out-dir>  (terminal.ts runs this)
import AppKit

let args = CommandLine.arguments
guard args.count == 3 else {
    FileHandle.standardError.write("usage: swift terminal.swift <tokens.json> <out-dir>\n".data(using: .utf8)!)
    exit(2)
}
let tokens = try! JSONSerialization.jsonObject(with: Data(contentsOf: URL(fileURLWithPath: args[1]))) as! [String: Any]
let name = tokens["name"] as! String
let ansiRoles = tokens["ansi"] as! [String]
let variants = tokens["variants"] as! [String: [String: Any]]

func c(_ hex: String) -> NSColor {
    let v = Int(hex.dropFirst(), radix: 16)!
    return NSColor(srgbRed: CGFloat((v >> 16) & 0xff) / 255, green: CGFloat((v >> 8) & 0xff) / 255,
                   blue: CGFloat(v & 0xff) / 255, alpha: 1)
}
func arch(_ o: Any) -> Data { try! NSKeyedArchiver.archivedData(withRootObject: o, requiringSecureCoding: false) }

let ansi = ["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"]
let font = NSFont(name: "BerkeleyMono-Regular", size: 15) ?? NSFont(name: "Berkeley Mono", size: 15)
    ?? NSFont.monospacedSystemFont(ofSize: 15, weight: .regular)

for (id, Name) in [("dark", "Dark"), ("light", "Light")] {
    let v = variants[id]!
    let role = { (r: String) in v[r] as! String }
    let pal = ansiRoles.map(role)
    var d: [String: Any] = [
        "name": "\(name) \(Name)", "type": "Window Settings", "ProfileCurrentVersion": 2.07,
        "BackgroundColor": arch(c(role("bg"))), "TextColor": arch(c(role("fg"))), "TextBoldColor": arch(c(role("fg"))),
        "CursorColor": arch(c(role("orange"))), "SelectionColor": arch(c(role("highlight"))),
        "Font": arch(font), "FontAntialias": true, "UseBrightBold": false,
        "columnCount": 120, "rowCount": 36,
    ]
    for (i, n) in ansi.enumerated() {
        d["ANSI\(n)Color"] = arch(c(pal[i]))
        d["ANSIBright\(n)Color"] = arch(c(pal[i + 8]))
    }
    let data = try! PropertyListSerialization.data(fromPropertyList: d, format: .xml, options: 0)
    try! data.write(to: URL(fileURLWithPath: args[2]).appendingPathComponent("cyclotron-\(id).terminal"))
}
