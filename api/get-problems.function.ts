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
    state: 'Assess'
  },
  '103': {
    state: 'Root Cause Analysis'
  },
  '104': {
    state: 'Fix In Progress'
  },
  '105': {
    state: 'Resolved'
  },
  '106': {
    state: 'Closed'
  },
  '107': {
    state: 'Cancelled'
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
