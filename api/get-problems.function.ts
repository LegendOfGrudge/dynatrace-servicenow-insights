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
  '101': {
    state: 'New'
  },
  '102': {
    state: 'In Progress'
  },
  '103': {
    state: 'On Hold'
  },
  '104': {
    state: 'Awaiting User Info'
  },
  '105': {
    state: 'Awaiting Evidence'
  },
  '106': {
    state: 'Resolved'
  },
  '107': {
    state: 'Closed'
  },
  '108': {
    state: 'Canceled'
  }
}

export default async function () {
  const instance = "https://optimizincdemo3.service-now.com";
  const username = "admin";
  const password = "";

  const encodedAuth = btoa(`${username}:${password}`);

  const url = `${instance}/api/now/table/problem?sysparm_query=ORDERBYDESCsys_created_on`;

  const res = await fetch(url, {
    method: "GET",
    headers: {
      "Accept": "application/json",
      "Authorization": `Basic ${encodedAuth}`
    }
  })
  let problems = await res.json();

  return problems.result.map((item) => ({
    ...item,
    priority: statusMap[item.priority].priority,
    state: stateMap[item.state].state
  }));;
}
