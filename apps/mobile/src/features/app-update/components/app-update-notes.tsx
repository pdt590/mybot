import type { MobileReleaseNoteGroup } from "@openbot/contracts/mobile-features";
import { Typography } from "heroui-native";
import { type ReactNode, useState } from "react";
import { View } from "react-native";
import { type SharedValue, useSharedValue } from "react-native-reanimated";

import type { MobileText } from "@/shared/lib/text";

// MyBot: no store update notes and no changelog link. They belong to the upstream app.

const ITEM_TEXT_INSET = 16;

export interface NoteLineRow {
  key: number;
  baseY: SharedValue<number>;
  className: string;
  children: ReactNode;
}

export function NoteItem({
  item,
  dot,
  textColor,
  compact = false,
  renderRow,
}: {
  item: string;
  dot: string;
  textColor?: string;
  compact?: boolean;
  renderRow: (row: NoteLineRow) => ReactNode;
}) {
  const itemY = useSharedValue(0);
  const [lines, setLines] = useState<{ start: number; text: string }[] | null>(null);
  const type = compact ? "body-sm" : "body";
  const textClassName = textColor ? "flex-1" : "flex-1 text-text-secondary";
  const textStyle = textColor ? { color: textColor } : undefined;
  const dotView = (
    <View
      className={compact ? "mt-[8px] size-1.5 rounded-full" : "mt-[9px] size-1.5 rounded-full"}
      style={{ backgroundColor: dot }}
    />
  );
  return (
    <View
      accessible
      accessibilityLabel={item}
      className={compact ? "mb-1.5" : "mb-2.5"}
      onLayout={(event) => itemY.set(event.nativeEvent.layout.y)}
    >
      <View pointerEvents="none" style={{ position: "absolute", left: ITEM_TEXT_INSET, right: 0, opacity: 0 }}>
        <Typography.Paragraph
          type={type}
          className="text-text-secondary"
          onTextLayout={(event) => {
            let start = 0;
            const next = event.nativeEvent.lines.map((line) => {
              const entry = { start, text: line.text.trimEnd() };
              start += line.text.length;
              return entry;
            });
            setLines((current) =>
              current?.length === next.length &&
              current.every((line, index) => line.start === next[index]?.start && line.text === next[index]?.text)
                ? current
                : next,
            );
          }}
        >
          {item}
        </Typography.Paragraph>
      </View>
      {lines
        ? lines.map((line) =>
            renderRow({
              key: line.start,
              baseY: itemY,
              className: "flex-row gap-2.5",
              children: (
                <>
                  {line.start === 0 ? dotView : <View className="size-1.5" />}
                  <Typography.Paragraph
                    type={type}
                    numberOfLines={1}
                    ellipsizeMode="clip"
                    className={textClassName}
                    style={textStyle}
                  >
                    {line.text}
                  </Typography.Paragraph>
                </>
              ),
            }),
          )
        : renderRow({
            key: -1,
            baseY: itemY,
            className: "flex-row gap-2.5",
            children: (
              <>
                {dotView}
                <Typography.Paragraph type={type} className={textClassName} style={textStyle}>
                  {item}
                </Typography.Paragraph>
              </>
            ),
          })}
    </View>
  );
}

export function groupTitle(t: MobileText["t"], group: MobileReleaseNoteGroup): string {
  switch (group.type) {
    case "notice":
      return t("mobile.app.update.group.notice");
    case "added":
      return t("mobile.app.update.group.added");
    case "changed":
      return t("mobile.app.update.group.changed");
    case "fixed":
      return t("mobile.app.update.group.fixed");
    case "removed":
      return t("mobile.app.update.group.removed");
    case "deprecated":
      return t("mobile.app.update.group.deprecated");
    case "security":
      return t("mobile.app.update.group.security");
    default:
      return group.heading;
  }
}
