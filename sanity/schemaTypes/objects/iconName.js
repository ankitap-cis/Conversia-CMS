import { defineType } from 'sanity'

// Icons are rendered with lucide-react (https://lucide.dev/icons). Add a name here to
// make it selectable in the Studio — the value must be the lucide icon name.
export const ICON_OPTIONS = [
  { title: 'Book', value: 'book-open' },
  { title: 'Boxes', value: 'boxes' },
  { title: 'Briefcase', value: 'briefcase' },
  { title: 'Clipboard list', value: 'clipboard-list' },
  { title: 'Clock', value: 'clock' },
  { title: 'Cloud', value: 'cloud' },
  { title: 'Expand', value: 'expand' },
  { title: 'File search', value: 'file-search' },
  { title: 'Flag', value: 'flag' },
  { title: 'Graduation cap', value: 'graduation-cap' },
  { title: 'Handshake', value: 'handshake' },
  { title: 'Key', value: 'key-round' },
  { title: 'Layers', value: 'layers' },
  { title: 'Lock', value: 'lock' },
  { title: 'Mail', value: 'mail' },
  { title: 'Megaphone', value: 'megaphone' },
  { title: 'Message circle', value: 'message-circle' },
  { title: 'Messages', value: 'messages-square' },
  { title: 'Pen', value: 'pen-line' },
  { title: 'Radar', value: 'radar' },
  { title: 'Repeat', value: 'repeat' },
  { title: 'Settings', value: 'settings-2' },
  { title: 'Shield check', value: 'shield-check' },
  { title: 'Stethoscope', value: 'stethoscope' },
  { title: 'Target', value: 'target' },
  { title: 'Trending up', value: 'trending-up' },
  { title: 'Users', value: 'users' },
  { title: 'Workflow', value: 'workflow' },
]

export const iconNameType = defineType({
  name: 'iconName',
  title: 'Icon',
  type: 'string',
  options: { list: ICON_OPTIONS, layout: 'dropdown' },
})
