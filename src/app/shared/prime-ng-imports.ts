import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CardModule } from 'primeng/card';
import { TabsModule } from 'primeng/tabs';
import { FloatLabelModule } from 'primeng/floatlabel';
import { Dialog } from 'primeng/dialog';
import { Message } from 'primeng/message';
import { SelectModule } from 'primeng/select';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { RippleModule } from 'primeng/ripple';

export const PRIME_NG_IMPORTS = [
  ButtonModule,
  CheckboxModule,
  InputTextModule,
  PasswordModule,
  CardModule,
  TabsModule,
  FloatLabelModule,
  Dialog,
  Message,
  SelectModule,
  IconFieldModule,
  InputIconModule,
  InputGroupModule,
  InputGroupAddonModule,
  RippleModule
] as const;


/***
 * i think we can break this down into groups like form components, data display components, etc
 * then export those groups separately for easier imports in components
 * e.g. FORM_IMPORTS, DATA_IMPORTS, etc.
 * im just not sure yet how to best execute that without making it too complicated
 */