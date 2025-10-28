const statusMap = {
  '1': {
    priority: 'Critical'
  },
  '2': {
    priority: 'High'
  },
  '3': {
    priority: 'Medium'
  },
  '4': {
    priority: 'Low'
  },
  '5': {
    priority: 'Planning'
  }
}

const stateMap = {
  '-5': {
    state: 'Cancelled'
  },
  '-4': {
    state: 'Failed'
  },
  '-3': {
    state: 'Rejected'
  },
  '-2': {
    state: 'Review'
  },
  '-1': {
    state: 'Assess'
  },
  '0': {
    state: 'New'
  },
  '1': {
    state: 'Authorize'
  },
  '2': {
    state: 'Scheduled'
  },
  '3': {
    state: 'Implement'
  },
  '4': {
    state: 'Review'
  },
  '5': {
    state: 'Closed'
  }
}

export default async function () {
  const instance = "https://optimizincdemo3.service-now.com";
  const username = "admin";
  const password = "";

  const encodedAuth = btoa(`${username}:${password}`);

  const url = `${instance}/api/now/table/change_request?sysparm_query=ORDERBYDESCsys_created_on`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      "Accept": "application/json",
      "Authorization": `Basic ${encodedAuth}`
    }
  })
  let changes = await res.json();

  return changes.result.map((item) => ({
    ...item,
    priority: statusMap[item.priority].priority,
    state: stateMap[item.state].state
  }));;
}