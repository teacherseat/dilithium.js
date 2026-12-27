# Stores all the events
events = {}

# Throw an error outside of the current call, so that it reaches the browser
# console and error trackers without stopping the code that called us
export report_error = (err)->
  setTimeout (-> throw err), 0

export $register = (scope,name,fun)->
  events[name] ?= {}
  events[name][scope] = fun

export $deregister = (scope,name)->
  delete events[name][scope] if events[name]

export $broadcast = (name, args...)->
  if name != "" && events[name]
    for key,fun of events[name]
      try
        fun(args...) if fun
      catch err
        report_error err

