// Writes the Cyclotron color lists for the macOS color picker from the design
// tokens: cyclotron-light.clr and cyclotron-dark.clr in <out-dir>.
// Usage: swift macos.swift <tokens.json> <out-dir>  (macos.ts runs this)
import AppKit

let args = CommandLine.arguments
guard args.count == 3 else {
    FileHandle.standardError.write("usage: swift macos.swift <tokens.json> <out-dir>\n".data(using: .utf8)!)
    exit(2)
}
let tokens = try! JSONSerialization.jsonObject(with: Data(contentsOf: URL(fileURLWithPath: args[1]))) as! [String: Any]
let name = tokens["name"] as! String
let variants = tokens["variants"] as! [String: [String: Any]]

// Picker order and names; the second field is the token role.
let roles: [(String, String)] = [
    ("Background", "bg"), ("Surface", "surface"), ("Highlight", "highlight"), ("Border", "border"),
    ("Muted", "muted"), ("Dim", "dim"), ("Foreground", "fg"),
    ("Orange", "orange"), ("Red", "red"), ("Amber", "amber"), ("Yellow", "yellow"),
    ("Green", "green"), ("Teal", "teal"), ("Blue", "blue"), ("Purple", "purple"), ("Pink", "pink"),
]

for (id, Name) in [("light", "Light"), ("dark", "Dark")] {
    let colors = variants[id]!
    let list = NSColorList(name: "\(name) \(Name)")
    for (i, (label, role)) in roles.enumerated() {
        let v = Int((colors[role] as! String).dropFirst(), radix: 16)!
        let color = NSColor(srgbRed: CGFloat((v >> 16) & 0xff) / 255, green: CGFloat((v >> 8) & 0xff) / 255,
                            blue: CGFloat(v & 0xff) / 255, alpha: 1)
        list.insertColor(color, key: label, at: i)
    }
    try! list.write(to: URL(fileURLWithPath: args[2]).appendingPathComponent("cyclotron-\(id).clr"))
}
