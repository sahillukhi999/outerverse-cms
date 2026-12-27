import * as migration_20261120_130148_initial from './20261120_130148_initial';
import * as migration_20261121_103411_legacy_content from './20261121_103411_legacy_content';
import * as migration_20261121_111255_ring_services from './20261121_111255_ring_services';
import * as migration_20261121_112922_service_cards from './20261121_112922_service_cards';
import * as migration_20261121_113330_service_flip from './20261121_113330_service_flip';
import * as migration_20261121_135059_about_page from './20261121_135059_about_page';
import * as migration_20261121_140004_about_bento from './20261121_140004_about_bento';
import * as migration_20261122_071312_restructure from './20261122_071312_restructure';
import * as migration_20261122_085840_services_v2 from './20261122_085840_services_v2';
import * as migration_20261127_191733_locations from './20261127_191733_locations';
import * as migration_20261127_192056_footer_locations from './20261127_192056_footer_locations';
import * as migration_20261227_182225_dynamic_cms from './20261227_182225_dynamic_cms';
import * as migration_20261227_202917_data_deletion_style from './20261227_202917_data_deletion_style';

export const migrations = [
  {
    up: migration_20261120_130148_initial.up,
    down: migration_20261120_130148_initial.down,
    name: '20261120_130148_initial',
  },
  {
    up: migration_20261121_103411_legacy_content.up,
    down: migration_20261121_103411_legacy_content.down,
    name: '20261121_103411_legacy_content',
  },
  {
    up: migration_20261121_111255_ring_services.up,
    down: migration_20261121_111255_ring_services.down,
    name: '20261121_111255_ring_services',
  },
  {
    up: migration_20261121_112922_service_cards.up,
    down: migration_20261121_112922_service_cards.down,
    name: '20261121_112922_service_cards',
  },
  {
    up: migration_20261121_113330_service_flip.up,
    down: migration_20261121_113330_service_flip.down,
    name: '20261121_113330_service_flip',
  },
  {
    up: migration_20261121_135059_about_page.up,
    down: migration_20261121_135059_about_page.down,
    name: '20261121_135059_about_page',
  },
  {
    up: migration_20261121_140004_about_bento.up,
    down: migration_20261121_140004_about_bento.down,
    name: '20261121_140004_about_bento',
  },
  {
    up: migration_20261122_071312_restructure.up,
    down: migration_20261122_071312_restructure.down,
    name: '20261122_071312_restructure',
  },
  {
    up: migration_20261122_085840_services_v2.up,
    down: migration_20261122_085840_services_v2.down,
    name: '20261122_085840_services_v2',
  },
  {
    up: migration_20261127_191733_locations.up,
    down: migration_20261127_191733_locations.down,
    name: '20261127_191733_locations',
  },
  {
    up: migration_20261127_192056_footer_locations.up,
    down: migration_20261127_192056_footer_locations.down,
    name: '20261127_192056_footer_locations',
  },
  {
    up: migration_20261227_182225_dynamic_cms.up,
    down: migration_20261227_182225_dynamic_cms.down,
    name: '20261227_182225_dynamic_cms',
  },
  {
    up: migration_20261227_202917_data_deletion_style.up,
    down: migration_20261227_202917_data_deletion_style.down,
    name: '20261227_202917_data_deletion_style'
  },
];
