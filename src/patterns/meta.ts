import { C, type Look } from '../lib/colors'

export interface PatternMeta {
  /** Starting colours for the preview. */
  look: Look
  /** Name of the second material shown in the preview (cord, lining, zip…), if there is one. */
  trimLabel?: string
  /** Sewing machine needle to use. */
  needle: string
  skills: string[]
}

const look = (colour: string, print: Look['print'] = 'solid', trim: string = C.Cream): Look => ({ colour, print, trim })

export const META: Record<string, PatternMeta> = {
  'envelope-cushion': { look: look(C.Mustard), needle: 'Universal 80/11', skills: ['Straight seams', 'Double-fold hem', 'Trimming corners'] },
  napkins: { look: look(C.Sage, 'gingham'), needle: 'Universal 80/11', skills: ['Double-fold hem', 'Mitred corners'] },
  'tea-towel': { look: look(C.Navy, 'stripe'), needle: 'Universal 80/11', skills: ['Double-fold hem', 'Making a loop'] },
  pillowcase: { look: look(C.Sky), needle: 'Universal 80/11', skills: ['Hemming', 'Housewife flap'] },
  placemats: { look: look(C.Terracotta), needle: 'Universal 90/14', skills: ['Turning through', 'Topstitching'] },
  bunting: { look: look(C.Blush, 'dots', C.Navy), trimLabel: 'Binding', needle: 'Universal 80/11', skills: ['Sewing points', 'Applying binding'] },
  'pot-holder': { look: look(C.Teal, 'gingham'), needle: 'Universal 90/14', skills: ['Layering wadding', 'Quilting lines', 'Turning through'] },
  'baby-blanket': { look: look(C.Lilac, 'dots', C.Cream), trimLabel: 'Backing', needle: 'Stretch 75/11 for minky, 80/11 for fleece', skills: ['Sewing slippery fabric', 'Walking foot', 'Topstitching'] },
  'storage-basket': { look: look(C.Sage, 'solid', C.Mustard), trimLabel: 'Lining', needle: 'Universal 90/14', skills: ['Boxed corners', 'Fusing interfacing', 'Bagging out a lining'] },
  'drawstring-bag': { look: look(C.Forest, 'floral', C.Cream), trimLabel: 'Cord', needle: 'Universal 80/11', skills: ['Casings', 'Threading cord'] },
  'drawstring-backpack': { look: look(C.Navy, 'solid', C.Mustard), trimLabel: 'Cord', needle: 'Universal 90/14', skills: ['Casings', 'Reinforcing stress points'] },
  'tote-bag': { look: look(C.Teal), needle: 'Denim 100/16', skills: ['Boxed corners', 'Straps', 'Box-X stitching'] },
  'zip-pouch': { look: look(C.Terracotta, 'dots', C.Charcoal), trimLabel: 'Zip', needle: 'Universal 90/14', skills: ['Inserting a zip', 'Zipper foot', 'Bagging out a lining'] },
  'laptop-sleeve': { look: look(C.Charcoal, 'solid', C.Mustard), trimLabel: 'Lining', needle: 'Universal 90/14', skills: ['Fusible fleece', 'Bagging out a lining'] },
  'pencil-roll': { look: look(C.Sky, 'stripe', C.Terracotta), trimLabel: 'Ribbon', needle: 'Universal 90/14', skills: ['Pockets', 'Channel stitching', 'Turning through'] },
  ruana: { look: look(C.Rust), needle: 'Universal 90/14 (ballpoint for fleece)', skills: ['Straight hems', 'Bar tack'] },
  'gathered-skirt': { look: look(C.Sage, 'floral'), needle: 'Universal 80/11', skills: ['Elastic casing', 'Even gathers', 'Hemming'] },
  'circle-skirt': { look: look(C.Navy, 'dots'), needle: 'Universal 80/11', skills: ['Cutting circles', 'Elastic waistband', 'Levelling a hem'] },
  'half-apron': { look: look(C.Mustard, 'stripe'), needle: 'Universal 90/14', skills: ['Waistband', 'Ties', 'Edgestitching'] },
  scrunchie: { look: look(C.Lilac), needle: 'Universal 80/11', skills: ['Sewing a tube', 'Threading elastic'] },
  'infinity-scarf': { look: look(C.Rust, 'stripe'), needle: 'Ballpoint 80/11 for jersey', skills: ['Sewing a tube', 'Joining a loop'] },
  coasters: { look: look(C.Terracotta, 'gingham'), needle: 'Universal 90/14', skills: ['Turning through', 'Topstitching'] },
  tablecloth: { look: look(C.Sky, 'gingham'), needle: 'Universal 80/11', skills: ['Double-fold hem', 'Neat corners'] },
  'table-runner': { look: look(C.Forest, 'stripe'), needle: 'Universal 80/11', skills: ['Turning through', 'Topstitching'] },
  curtains: { look: look(C.Sage, 'floral'), needle: 'Universal 80/11', skills: ['Deep double hems', 'Rod pocket'] },
  'bento-bag': { look: look(C.Navy, 'dots'), needle: 'Universal 80/11', skills: ['Double-fold hem', 'Folded construction'] },
  'key-fob': { look: look(C.Teal, 'floral'), needle: 'Universal 90/14', skills: ['Fusing interfacing', 'Attaching a clip'] },
  'book-cover': { look: look(C.Lilac, 'floral'), needle: 'Universal 80/11', skills: ['Turning through', 'Edgestitching'] },
  'burp-cloth': { look: look(C.Blush, 'dots', C.Cream), trimLabel: 'Backing', needle: 'Universal 90/14', skills: ['Sewing towelling', 'Turning through'] },
}

/** Tools every pattern needs, alongside the needle above. */
export const BASIC_TOOLS = [
  'Sewing machine',
  'Fabric scissors or rotary cutter and mat',
  'Pins or clips',
  'Iron and ironing board',
  'Tape measure and ruler',
  'Tailor\'s chalk or fabric marker',
]
