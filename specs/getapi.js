import http from 'k6/http';
import { sleep } from 'k6';

// // test configuration per vu

// export const options = {
//   vus: 10,            // 10 virtual users
//   duration: '30s',    // run for 30 seconds
// };

//shared virtual user configuration

export const options = {
  scenarios: {
    shared: {
      executor: 'shared-iterations', //executor: 'per-vu-iterations'
      vus: 10,
      iterations: 200,
      maxDuration: '30s',
    },
  },
};

export default function () {
    http.get('https://k6.io');
    sleep(1);
}
