import ActivityKit
import AppIntents
import SwiftUI
import WidgetKit

/// The content states the app writes (`features/surfaces/activity-state.ts`), already worded. The
/// later fields are optional: an activity started by an older app still decodes.
struct PendingPayState: Decodable {
  struct Parts: Decodable {
    let prefix: String
    let number: String
    let suffix: String
  }

  let spendId: String
  let caption: String
  let title: String
  let short: String
  let paid: String
  let paidIcon: String?
  let path: String
  let companion: String?
  let accent: String
  let onAccent: String
  let amount: Parts?
  let detail: String?
  let bankCaption: String?
  let since: String?
}


extension SurfaceAttributes.ContentState {
  func decoded<T: Decodable>(_ type: T.Type) -> T? {
    guard let data = json.data(using: .utf8) else { return nil }
    return try? JSONDecoder().decode(type, from: data)
  }
}

/// The look's display face, as the widgets last wrote it.
var activityDisplayFont: String? { SurfaceSnapshot.load()?.strings["font.display"] }

/// Live Activity for waiting QR payments.
struct SurfaceActivityWidget: Widget {
  var body: some WidgetConfiguration {
    ActivityConfiguration(for: SurfaceAttributes.self) { context in
      LockBanner(attributes: context.attributes, state: context.state)
        .activityBackgroundTint(Color.black)
        .activitySystemActionForegroundColor(ThemeTokens.Activity.ink)
    } dynamicIsland: { context in
      let attributes = context.attributes
      let state = context.state
      let pay = attributes.kind == "pendingPay" ? state.decoded(PendingPayState.self) : nil
      return DynamicIsland {
        DynamicIslandExpandedRegion(.bottom) {
          if let pay {
            PendingPayExpanded(state: pay)
          }
        }
      } compactLeading: {
        if pay != nil {
          Image(systemName: "creditcard")
            .foregroundStyle(Color.white)
        }
      } compactTrailing: {
        if let pay {
          Text(pay.short)
            .font(SurfaceFont.body(size: 14, weight: 650))
            .foregroundStyle(Color(css: pay.accent))
        }
      } minimal: {
        if let pay {
          Text(pay.short)
            .font(.system(size: 12, weight: .semibold))
            .foregroundStyle(Color(css: pay.accent))
            .minimumScaleFactor(0.6)
        }
      }
      .widgetURL(appLink(pay?.path ?? "/app"))
    }
  }
}

/// The companion picture the app drew, in the activity's mood, or nothing in serious mode.
struct CompanionOrNothing: View {
  let name: String?
  let size: Int

  var body: some View {
    if let name, let image = CompanionImage.load(mood: name, size: size) {
      Image(uiImage: image).resizable().frame(width: CGFloat(size), height: CGFloat(size))
    }
  }
}

/// Lock Screen: the waiting payment on the banner's dark glass.
struct LockBanner: View {
  let attributes: SurfaceAttributes
  let state: SurfaceAttributes.ContentState

  var body: some View {
    Group {
      if attributes.kind == "pendingPay", let pay = state.decoded(PendingPayState.self) {
        PendingPayLock(state: pay)
          .padding(EdgeInsets(top: 14, leading: 16, bottom: 16, trailing: 16))
          .widgetURL(appLink(pay.path))
      }
    }
    .foregroundStyle(ThemeTokens.Activity.ink)
  }
}

/// A Live Activity's 40 pt pill: Paid on a waiting payment.
struct ActivityPill<Label: View>: View {
  let background: Color
  let foreground: Color
  @ViewBuilder let label: () -> Label

  var body: some View {
    HStack(spacing: 5, content: label)
      .font(SurfaceFont.body(size: 14, weight: 650))
      .foregroundStyle(foreground)
      .frame(maxWidth: .infinity)
      .frame(height: 40)
      .background(background, in: Capsule())
  }
}

/// "Paid": leaves the inbox event and ends the activity.
struct PaidButton: View {
  let state: PendingPayState

  var body: some View {
    Button(intent: MarkPaidIntent(spendId: state.spendId)) {
      ActivityPill(background: Color(css: state.accent), foreground: Color(css: state.onAccent)) {
        if let icon = state.paidIcon { Text(icon).font(SurfaceFont.symbol(size: 18)) }
        Text(state.paid)
      }
    }
    .buttonStyle(.plain)
  }
}
