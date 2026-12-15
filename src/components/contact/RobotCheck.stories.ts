import Honeypot from './Honeypot.astro';
import RobotCheck from './RobotCheck.astro';

/** The form has two ways to keep robots out: this, and a field called Honeypot that only a robot would fill in. */
export default { title: 'Contact/RobotCheck', component: RobotCheck, subcomponents: { Honeypot } };

/** Before anyone has started to write. */
export const Waiting = {};
