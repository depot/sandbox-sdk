import {createClient, Sandbox} from '@depot/sandbox'
import {SandboxCommandExecutionStatus} from '@depot/sandbox/gen/command'
import {FileType} from '@depot/sandbox/gen/filesystem'
import {SandboxLogEntrySchema} from '@depot/sandbox/gen/logs'
import {SandboxRefSchema} from '@depot/sandbox/gen/refs'
import {SandboxService, SandboxStatus} from '@depot/sandbox/gen/sandbox'
import assert from 'node:assert/strict'

assert.equal(typeof createClient, 'function')
assert.equal(typeof Sandbox, 'function')
assert.equal(SandboxService.typeName, 'depot.sandbox.v1.SandboxService')
assert.equal(SandboxStatus.UNSPECIFIED, 0)
assert.equal(FileType.UNSPECIFIED, 0)
assert.equal(SandboxCommandExecutionStatus.UNSPECIFIED, 0)
assert.equal(SandboxLogEntrySchema.typeName, 'depot.sandbox.v1.SandboxLogEntry')
assert.equal(SandboxRefSchema.typeName, 'depot.sandbox.v1.SandboxRef')
