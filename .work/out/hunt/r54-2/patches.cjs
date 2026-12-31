const f = 'glass-address-input.tsx'
module.exports = [
  [f, "import { GlassCombobox } from './glass-combobox'", "import { GlassCombobox, type GlassComboboxProps } from './glass-combobox'"],
  [f, '  fillErrorLabel?: string\n', "  fillErrorLabel?: string\n  /** What a screen reader hears as a list changes, in your language; UI SDK's own option. Default: its English words (`3 results`). */\n  announcement?: GlassComboboxProps['announcement']\n"],
  [f, "type StreetProps = Pick<GlassAddressInputProps, 'size'", "type StreetProps = Pick<GlassAddressInputProps, 'announcement' | 'size'"],
  [f, "errorLabel, retryLabel }: StreetProps)", "errorLabel, retryLabel, announcement }: StreetProps)"],
  [f, '      status={loaded.status}\n', '      status={loaded.status}\n      announcement={announcement}\n'],
  [f, "  fillErrorLabel = 'Could not fill in the rest',\n", "  fillErrorLabel = 'Could not fill in the rest',\n  announcement,\n"],
  [f, "{...{ countries, suggested,", "{...{ announcement, countries, suggested,"],
  [f, "<GlassCombobox key={country} {...shared} filter", "<GlassCombobox key={country} {...shared} announcement={announcement} filter"],
  [f, "{...{ size, readOnly, placeholder, empty,", "{...{ announcement, size, readOnly, placeholder, empty,"],
]
