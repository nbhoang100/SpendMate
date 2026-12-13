import SwiftUI
import WidgetKit

/// SpendMate, as home-screen widgets ("Cài đặt widget"'s styles): the white card with the
/// big orange cat, drawn from the snapshot's `widget` section — every number and word was
/// decided by the app, in its language. Two sizes: the horizontal (medium) card and the
/// large square with the month's category donut (Lucian #097, synced to the warm UI).
/// Both carry Thêm chi / Chụp ảnh / Quét QR buttons that open straight into the action;
/// tapping anywhere else opens Cài đặt widget.
struct SpendMateWidget: Widget {
  var body: some WidgetConfiguration {
    StaticConfiguration(kind: "SpendMate", provider: SurfaceTimelineProvider()) { entry in
      SpendMateView(entry: entry)
    }
    .configurationDisplayName(Text("SpendMate"))
    .description(Text("Hôm nay, tháng này, thêm nhanh — chi tiêu của bạn trên màn hình chính."))
    .supportedFamilies([.systemMedium, .systemLarge])
    .contentMarginsDisabled()
  }
}

private enum SpendMateColors {
  static let card = Color(red: 1.0, green: 1.0, blue: 1.0)
  static let ink = Color(red: 0.17, green: 0.11, blue: 0.03)
  static let muted = Color(red: 0.54, green: 0.48, blue: 0.37)
  static let amber = Color(red: 0.87, green: 0.54, blue: 0.04)
  static let amberSoft = Color(red: 0.99, green: 0.95, blue: 0.88)
  static let coin = Color(red: 0.96, green: 0.74, blue: 0.38)
  static let line = Color(red: 0.89, green: 0.84, blue: 0.75)
  static let track = Color(red: 0.93, green: 0.90, blue: 0.84)
}

/// The orange cat hugging its coin, drawn from shapes: round head, upright ears, big open
/// eyes with highlights, rosy cheeks and a wide open smile.
struct SpendMateCat: View {
  let size: CGFloat

  var body: some View {
    ZStack(alignment: .bottomTrailing) {
      ZStack {
        // Ears.
        Path { path in
          path.move(to: CGPoint(x: size * 0.16, y: size * 0.30))
          path.addLine(to: CGPoint(x: size * 0.22, y: size * 0.02))
          path.addLine(to: CGPoint(x: size * 0.42, y: size * 0.24))
          path.closeSubpath()
        }
        .fill(SpendMateColors.amber)
        Path { path in
          path.move(to: CGPoint(x: size * 0.84, y: size * 0.30))
          path.addLine(to: CGPoint(x: size * 0.78, y: size * 0.02))
          path.addLine(to: CGPoint(x: size * 0.58, y: size * 0.24))
          path.closeSubpath()
        }
        .fill(SpendMateColors.amber)
        // Head.
        Circle()
          .fill(SpendMateColors.amber)
          .frame(width: size * 0.82, height: size * 0.82)
        // Cheeks.
        Circle()
          .fill(Color(red: 0.98, green: 0.62, blue: 0.55).opacity(0.55))
          .frame(width: size * 0.16, height: size * 0.16)
          .offset(x: -size * 0.26, y: size * 0.10)
        Circle()
          .fill(Color(red: 0.98, green: 0.62, blue: 0.55).opacity(0.55))
          .frame(width: size * 0.16, height: size * 0.16)
          .offset(x: size * 0.26, y: size * 0.10)
        // Big open eyes with highlights.
        ForEach([-1.0, 1.0], id: \.self) { side in
          ZStack {
            Circle()
              .fill(Color(red: 0.23, green: 0.14, blue: 0.02))
              .frame(width: size * 0.13, height: size * 0.13)
            Circle()
              .fill(Color.white)
              .frame(width: size * 0.045, height: size * 0.045)
              .offset(x: size * 0.02, y: -size * 0.025)
          }
          .offset(x: CGFloat(side) * size * 0.15, y: -size * 0.07)
        }
        // Wide open smile.
        Path { path in
          path.move(to: CGPoint(x: -size * 0.11, y: size * 0.08))
          path.addQuadCurve(
            to: CGPoint(x: size * 0.11, y: size * 0.08),
            control: CGPoint(x: 0, y: size * 0.26))
          path.closeSubpath()
        }
        .fill(Color(red: 0.54, green: 0.28, blue: 0.05))
      }
      .frame(width: size, height: size)
      // The coin.
      ZStack {
        Circle()
          .fill(SpendMateColors.coin)
          .frame(width: size * 0.42, height: size * 0.42)
        Text("đ")
          .font(.system(size: size * 0.24, weight: .black))
          .foregroundStyle(Color(red: 0.55, green: 0.36, blue: 0.05))
      }
      .offset(x: size * 0.06, y: size * 0.06)
    }
    .frame(width: size, height: size)
  }
}

struct SpendMateView: View {
  let entry: SurfaceEntry
  @Environment(\.widgetFamily) private var family

  var body: some View {
    let widget = entry.snapshot?.widget ?? .sample()
    Group {
      if family == .systemLarge {
        SpendMateLargeCard(widget: widget, entry: entry)
      } else {
        SpendMateCard(widget: widget, entry: entry)
      }
    }
    .widgetURL(entry.link(entry.snapshot?.links?.widgetSettings ?? "/app"))
  }
}

/// Thêm chi / Chụp ảnh / Quét QR — each opens straight into its action.
private struct SpendMateActions: View {
  let widget: SurfaceSnapshot.SpendMateWidget
  let entry: SurfaceEntry
  var height: CGFloat = 44

  var body: some View {
    HStack(spacing: 8) {
      action(
        label: widget.addLabel ?? "Thêm chi tiêu",
        icon: "plus",
        path: entry.snapshot?.links?.add ?? "/app/quick-add",
        filled: true)
      action(
        label: widget.cameraLabel ?? "Chụp ảnh",
        icon: "camera.fill",
        path: entry.snapshot?.links?.camera ?? "/app/quick-add?photoSource=camera",
        filled: false)
      action(
        label: widget.qrLabel ?? "Quét QR",
        icon: "qrcode.viewfinder",
        path: entry.snapshot?.links?.scan ?? "/app/scan",
        filled: false)
    }
  }

  @ViewBuilder
  private func action(label: String, icon: String, path: String, filled: Bool) -> some View {
    if let url = entry.link(path) {
      Link(destination: url) {
        HStack(spacing: 5) {
          Image(systemName: icon)
            .font(.system(size: 13, weight: .heavy))
          Text(label)
            .font(.system(size: 12.5, weight: .heavy))
            .lineLimit(1)
            .minimumScaleFactor(0.8)
        }
        .foregroundStyle(filled ? Color.white : SpendMateColors.amber)
        .frame(maxWidth: .infinity)
        .frame(height: height)
        .background(filled ? SpendMateColors.amber : SpendMateColors.amberSoft)
        .clipShape(RoundedRectangle(cornerRadius: 14))
      }
    }
  }
}

/// The horizontal card: today's (or the month's) number, the big cat, the three actions.
private struct SpendMateCard: View {
  let widget: SurfaceSnapshot.SpendMateWidget
  let entry: SurfaceEntry

  var body: some View {
    VStack(alignment: .leading, spacing: 8) {
      HStack(alignment: .top, spacing: 12) {
        VStack(alignment: .leading, spacing: 3) {
          Text(widget.style == "month" ? widget.monthLabel : widget.todayLabel)
            .font(.system(size: 11, weight: .heavy))
            .tracking(0.4)
            .foregroundStyle(SpendMateColors.muted)
            .lineLimit(1)
          Text(widget.style == "month" ? widget.monthTotalText : widget.todayTotalText)
            .font(.system(size: 30, weight: .black))
            .foregroundStyle(SpendMateColors.ink)
            .lineLimit(1)
            .minimumScaleFactor(0.7)
          Text(widget.style == "month" ? widget.monthSub : widget.todaySub)
            .font(.system(size: 12, weight: .semibold))
            .foregroundStyle(SpendMateColors.muted)
            .lineLimit(1)
        }
        Spacer(minLength: 0)
        SpendMateCat(size: 68)
      }
      Spacer(minLength: 0)
      SpendMateActions(widget: widget, entry: entry)
      HStack {
        Text(widget.monthFooterLabel)
          .font(.system(size: 12, weight: .semibold))
          .foregroundStyle(SpendMateColors.muted)
        Spacer()
        Text(widget.monthTotalText)
          .font(.system(size: 13, weight: .heavy))
          .foregroundStyle(SpendMateColors.ink)
      }
    }
    .padding(16)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    .containerBackground(for: .widget) { SpendMateColors.card }
  }
}

/// The large square: the month's category donut with the total in the middle, the legend
/// beside it (read-only, no category toggles), the big cat, and the three actions.
private struct SpendMateLargeCard: View {
  let widget: SurfaceSnapshot.SpendMateWidget
  let entry: SurfaceEntry

  var body: some View {
    VStack(alignment: .leading, spacing: 10) {
      HStack(alignment: .top, spacing: 12) {
        VStack(alignment: .leading, spacing: 3) {
          Text(widget.monthLabel)
            .font(.system(size: 11, weight: .heavy))
            .tracking(0.4)
            .foregroundStyle(SpendMateColors.muted)
            .lineLimit(1)
          Text(widget.monthSub)
            .font(.system(size: 17, weight: .black))
            .foregroundStyle(SpendMateColors.ink)
            .lineLimit(1)
        }
        Spacer(minLength: 0)
        SpendMateCat(size: 72)
      }
      HStack(alignment: .center, spacing: 16) {
        donut
          .frame(width: 150, height: 150)
        VStack(alignment: .leading, spacing: 7) {
          ForEach(Array((widget.categories ?? []).enumerated()), id: \.offset) { _, row in
            HStack(spacing: 7) {
              RoundedRectangle(cornerRadius: 4)
                .fill(Color(css: row.color))
                .frame(width: 11, height: 11)
              Text(row.name)
                .font(.system(size: 12.5, weight: .bold))
                .foregroundStyle(SpendMateColors.ink)
                .lineLimit(1)
              Spacer(minLength: 4)
              Text(row.totalText)
                .font(.system(size: 12, weight: .heavy))
                .foregroundStyle(SpendMateColors.muted)
                .lineLimit(1)
            }
          }
          if (widget.categories ?? []).isEmpty {
            Text(widget.todaySub)
              .font(.system(size: 12.5, weight: .semibold))
              .foregroundStyle(SpendMateColors.muted)
          }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
      }
      Spacer(minLength: 0)
      SpendMateActions(widget: widget, entry: entry, height: 48)
    }
    .padding(18)
    .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    .containerBackground(for: .widget) { SpendMateColors.card }
  }

  private var donut: some View {
    ZStack {
      Circle()
        .stroke(SpendMateColors.track, lineWidth: 24)
      ForEach(Array(segments.enumerated()), id: \.offset) { _, segment in
        Circle()
          .trim(from: segment.start, to: segment.end)
          .stroke(
            Color(css: segment.color),
            style: StrokeStyle(lineWidth: 24, lineCap: .butt))
          .rotationEffect(.degrees(-90))
      }
      VStack(spacing: 1) {
        Text(widget.monthFooterLabel)
          .font(.system(size: 10.5, weight: .bold))
          .foregroundStyle(SpendMateColors.muted)
          .lineLimit(1)
          .minimumScaleFactor(0.8)
        Text(widget.monthTotalShort)
          .font(.system(size: 21, weight: .black))
          .foregroundStyle(SpendMateColors.ink)
          .lineLimit(1)
          .minimumScaleFactor(0.7)
        Text(widget.monthTotalText)
          .font(.system(size: 11, weight: .heavy))
          .foregroundStyle(SpendMateColors.amber)
          .lineLimit(1)
          .minimumScaleFactor(0.8)
      }
      .padding(.horizontal, 26)
    }
    .padding(12)
  }

  private var segments: [(start: CGFloat, end: CGFloat, color: String)] {
    var start: CGFloat = 0
    return (widget.categories ?? []).map { row in
      // A hairline gap between slices, like the Lucian donut.
      let end = min(1, start + CGFloat(row.fraction))
      let segment = (start: start, end: max(start, end - 0.006), color: row.color)
      start = end
      return segment
    }
  }
}
