function diff(date1, date2, options = { style: "long" }) {
  const d1 = new Date(date1);
  const d2 = new Date(date2);

  const diffMs = d1 - d2;
  const diffSec = Math.round(diffMs / 1000);
  const diffMin = Math.round(diffSec / 60);
  const diffHr = Math.round(diffMin / 60);
  const diffDay = Math.round(diffHr / 24);

  const style = options.style || "long";

  // 🔹 Special cases
  if (Math.abs(diffSec) < 10) return style === "long" ? "just now" : "now";
  if (diffDay === -1) return style === "long" ? "yesterday" : "1d";
  if (diffDay === 1) return style === "long" ? "tomorrow" : "1d";
  if (diffDay <= -7 && diffDay > -14)
    return style === "long" ? "last week" : "1w";
  if (diffDay >= 7 && diffDay < 14)
    return style === "long" ? "next week" : "1w";

  // 🔹 Absolute values
  const absSec = Math.abs(diffSec);
  const absMin = Math.abs(diffMin);
  const absHr = Math.abs(diffHr);
  const absDay = Math.abs(diffDay);

  let result;
  if (style === "short") {
    if (absSec < 60) result = absSec + "s";
    else if (absMin < 60) result = absMin + "m";
    else if (absHr < 24) result = absHr + "h";
    else if (absDay < 30) result = absDay + "d";
    else if (absDay < 365) result = Math.floor(absDay / 30) + "mo";
    else result = Math.floor(absDay / 365) + "y";
  } else {
    if (absSec < 60) result = absSec + " seconds";
    else if (absMin < 60) result = absMin + " minutes";
    else if (absHr < 24) result = absHr + " hours";
    else if (absDay < 30) result = absDay + " days";
    else if (absDay < 365) result = Math.floor(absDay / 30) + " months";
    else result = Math.floor(absDay / 365) + " years";
  }

  return diffMs < 0
    ? style === "short"
      ? result
      : result + " ago"
    : style === "short"
    ? "in " + result
    : "in " + result;
}

module.exports = { diff };
