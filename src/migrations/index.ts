import * as migration_20260328_003824 from './20260328_003824';
import * as migration_20261105_220000_content_order from './20261105_220000_content_order';
import * as migration_20261106_010000_optional_testimonial_details from './20261106_010000_optional_testimonial_details';

export const migrations = [
  {
    up: migration_20260328_003824.up,
    down: migration_20260328_003824.down,
    name: '20260328_003824'
  },
  {
    up: migration_20261105_220000_content_order.up,
    down: migration_20261105_220000_content_order.down,
    name: '20261105_220000_content_order'
  },
  {
    up: migration_20261106_010000_optional_testimonial_details.up,
    down: migration_20261106_010000_optional_testimonial_details.down,
    name: '20261106_010000_optional_testimonial_details'
  },
];
